import { MAX_SERIES } from "@/components/charts/series";
import { DIAS_POR_VENCER } from "@/lib/constants";
import { db } from "@/lib/db";
import { today } from "@/lib/clock";
import { toDateInput } from "@/lib/format";
import * as ventas from "@/features/ventas/service";
import { periodosMes, variacionPct } from "./domain";

const DAY_MS = 86_400_000;
/** Días que abarca el gráfico de ventas recientes (incluye hoy). */
export const DIAS_GRAFICO = 30;

export async function getResumen() {
  const hoy = await today();
  const limite = new Date(hoy.getTime() + DIAS_POR_VENCER * DAY_MS);
  const { inicioMes, inicioMesAnterior, finMesAnterior } = periodosMes(hoy);
  const vigente = { fechavencimiento: { gte: hoy } };

  const [
    ventasHoy,
    ventasMes,
    ventasMesAnterior,
    lotesVigentes,
    lotesPorVencer,
    productos,
    productosSinLote,
    clientes,
    clientesConCompras,
    ultimas,
  ] = await Promise.all([
    db.venta.aggregate({ where: { fechaventa: hoy }, _count: true, _sum: { total: true } }),
    db.venta.aggregate({ where: { fechaventa: { gte: inicioMes, lte: hoy } }, _count: true, _sum: { total: true } }),
    db.venta.aggregate({ where: { fechaventa: { gte: inicioMesAnterior, lte: finMesAnterior } }, _sum: { total: true } }),
    db.lote.count({ where: vigente }),
    db.lote.count({ where: { fechavencimiento: { gte: hoy, lte: limite } } }),
    db.producto.count(),
    // Productos que hoy no se pueden vender: ninguno de sus lotes está vigente (RN07).
    db.producto.count({ where: { lote: { none: vigente } } }),
    db.cliente.count(),
    db.cliente.count({ where: { venta: { some: {} } } }),
    ventas.list(5),
  ]);

  const montoMes = ventasMes._sum.total?.toNumber() ?? 0;

  return {
    ventasHoy: { cantidad: ventasHoy._count, total: ventasHoy._sum.total?.toNumber() ?? 0 },
    ventasMes: {
      cantidad: ventasMes._count,
      total: montoMes,
      variacion: variacionPct(montoMes, ventasMesAnterior._sum.total?.toNumber() ?? 0),
    },
    lotesVigentes,
    lotesPorVencer,
    productos,
    productosSinLote,
    clientes: { total: clientes, conCompras: clientesConCompras },
    ultimas,
  };
}

export type CategoriaVentas = {
  nombre: string;
  unidades: number;
  monto: number;
  /** Color fijo de la categoría; `null` = agrupada en "Otras". */
  slot: number | null;
};
export type ProductoVendido = { nombre: string; categoria: string; unidades: number; monto: number };
export type VentaDiaria = { fecha: string; monto: number; ventas: number };

/**
 * Ventas históricas por categoría. El color sigue a la categoría (según su orden de creación),
 * no a su posición en el ranking; las que exceden los colores disponibles se agrupan en "Otras".
 */
export async function ventasPorCategoria(): Promise<CategoriaVentas[]> {
  const [filas, categorias] = await Promise.all([
    db.$queryRaw<{ idcategoria: number; nombre: string; unidades: number; monto: number }[]>`
      SELECT c.idcategoria, c.nombrecategoria AS nombre,
             SUM(d.cantidad)::int AS unidades, SUM(d.subtotal)::float8 AS monto
      FROM detalleventa d
      JOIN lote l ON l.idlote = d.idlote
      JOIN producto p ON p.idproducto = l.idproducto
      JOIN categoria c ON c.idcategoria = p.idcategoria
      GROUP BY c.idcategoria, c.nombrecategoria
      ORDER BY monto DESC`,
    db.categoria.findMany({ orderBy: { idcategoria: "asc" }, select: { idcategoria: true } }),
  ]);

  const orden = new Map(categorias.map((c, index) => [c.idcategoria, index]));
  const resultado: CategoriaVentas[] = [];
  const otras: CategoriaVentas = { nombre: "Otras", unidades: 0, monto: 0, slot: null };

  for (const fila of filas) {
    const index = orden.get(fila.idcategoria) ?? MAX_SERIES;
    if (index < MAX_SERIES) {
      resultado.push({ nombre: fila.nombre, unidades: fila.unidades, monto: fila.monto, slot: index });
    } else {
      otras.unidades += fila.unidades;
      otras.monto += fila.monto;
    }
  }
  return otras.unidades > 0 ? [...resultado, otras] : resultado;
}

export function productosMasVendidos(limit = 8): Promise<ProductoVendido[]> {
  return db.$queryRaw<ProductoVendido[]>`
    SELECT p.nombre, c.nombrecategoria AS categoria,
           SUM(d.cantidad)::int AS unidades, SUM(d.subtotal)::float8 AS monto
    FROM detalleventa d
    JOIN lote l ON l.idlote = d.idlote
    JOIN producto p ON p.idproducto = l.idproducto
    JOIN categoria c ON c.idcategoria = p.idcategoria
    GROUP BY p.idproducto, p.nombre, c.nombrecategoria
    ORDER BY unidades DESC, monto DESC
    LIMIT ${limit}`;
}

/** Total vendido por día en los últimos `DIAS_GRAFICO` días, con los días sin ventas en cero. */
export async function ventasUltimoMes(): Promise<VentaDiaria[]> {
  const hasta = await today();
  const desde = toDateInput(new Date(hasta.getTime() - (DIAS_GRAFICO - 1) * DAY_MS));

  return db.$queryRaw<VentaDiaria[]>`
    SELECT to_char(d, 'YYYY-MM-DD') AS fecha,
           COALESCE(SUM(v.total), 0)::float8 AS monto,
           COUNT(v.idventa)::int AS ventas
    FROM generate_series(${desde}::date, ${toDateInput(hasta)}::date, interval '1 day') AS d
    LEFT JOIN venta v ON v.fechaventa = d::date
    GROUP BY d
    ORDER BY d`;
}

export type MesComprasVentas = { mes: string; ventas: number; compras: number };
export type VentaEmpleado = { id: number; nombre: string; cargo: string; ventas: number; monto: number };
export type MejorCliente = { id: number; nombre: string; ventas: number; monto: number };
export type VentasPorTipoCliente = {
  registrados: { ventas: number; monto: number };
  noRegistrados: { ventas: number; monto: number };
};

/** Ventas y compras totales de cada uno de los últimos 6 meses (incluye el actual). */
export async function comprasVsVentas(): Promise<MesComprasVentas[]> {
  const hasta = toDateInput(await today());

  return db.$queryRaw<MesComprasVentas[]>`
    SELECT to_char(m, 'YYYY-MM') AS mes,
           COALESCE((SELECT SUM(v.total) FROM venta v WHERE date_trunc('month', v.fechaventa)::date = m), 0)::float8 AS ventas,
           COALESCE((SELECT SUM(c.total) FROM compra c WHERE date_trunc('month', c.fechacompra)::date = m), 0)::float8 AS compras
    FROM generate_series(
      (date_trunc('month', ${hasta}::date) - interval '5 months')::date,
      date_trunc('month', ${hasta}::date)::date,
      interval '1 month'
    ) AS m
    ORDER BY m`;
}

/** Ventas históricas por empleado (RN21: cada venta la registra un único empleado). */
export function ventasPorEmpleado(): Promise<VentaEmpleado[]> {
  return db.$queryRaw<VentaEmpleado[]>`
    SELECT e.idempleado AS id, e.nombre || ' ' || e.apellido AS nombre, e.cargo,
           COUNT(v.idventa)::int AS ventas, SUM(v.total)::float8 AS monto
    FROM venta v
    JOIN empleado e ON e.idempleado = v.idempleado
    GROUP BY e.idempleado, e.nombre, e.apellido, e.cargo
    ORDER BY monto DESC`;
}

/** Los clientes registrados que más compraron (las ventas a no registrados no tienen cliente). */
export function mejoresClientes(limit = 5): Promise<MejorCliente[]> {
  return db.$queryRaw<MejorCliente[]>`
    SELECT c.idcliente AS id, trim(concat(c.nombre, ' ', c.apellido)) AS nombre,
           COUNT(v.idventa)::int AS ventas, SUM(v.total)::float8 AS monto
    FROM venta v
    JOIN cliente c ON c.idcliente = v.idcliente
    GROUP BY c.idcliente, c.nombre, c.apellido
    ORDER BY monto DESC, ventas DESC
    LIMIT ${limit}`;
}

/** Reparto de las ventas entre clientes registrados (RN01) y no registrados. */
export async function ventasPorTipoCliente(): Promise<VentasPorTipoCliente> {
  const filas = await db.$queryRaw<{ registrado: boolean; ventas: number; monto: number }[]>`
    SELECT (idcliente IS NOT NULL) AS registrado, COUNT(*)::int AS ventas, COALESCE(SUM(total), 0)::float8 AS monto
    FROM venta
    GROUP BY 1`;

  const buscar = (registrado: boolean) => {
    const fila = filas.find((f) => f.registrado === registrado);
    return { ventas: fila?.ventas ?? 0, monto: fila?.monto ?? 0 };
  };
  return { registrados: buscar(true), noRegistrados: buscar(false) };
}

export async function getEstadisticas() {
  const [porCategoria, masVendidos, ultimoMes, mensual, porEmpleado, clientes, tiposCliente] = await Promise.all([
    ventasPorCategoria(),
    productosMasVendidos(),
    ventasUltimoMes(),
    comprasVsVentas(),
    ventasPorEmpleado(),
    mejoresClientes(),
    ventasPorTipoCliente(),
  ]);
  return { porCategoria, masVendidos, ultimoMes, mensual, porEmpleado, clientes, tiposCliente };
}
