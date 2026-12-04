import { DomainError } from "@/lib/errors";
import { db } from "@/lib/db";
import { today } from "@/lib/clock";
import { fullName } from "@/lib/format";
import { calcularSubtotal, calcularTotal, consolidarItems, elegirLote } from "./domain";
import type { VentaInput } from "./schema";

export type VentaResumen = {
  id: number;
  fecha: Date;
  total: number;
  cliente: string;
  empleado: string;
  metodopago: string | null;
};

/**
 * RN03/RN09/RN14: registra la venta, sus detalles y su único pago en una sola transacción.
 * Devuelve el id de la venta (su comprobante, RN11).
 */
export async function registrar(input: VentaInput): Promise<number> {
  const hoy = await today();

  return db.$transaction(async (tx) => {
    const items = consolidarItems(input.items);

    const productos = await tx.producto.findMany({
      where: { idproducto: { in: items.map((i) => i.idproducto) } },
      include: {
        lote: {
          where: { fechavencimiento: { gte: hoy } },
          orderBy: { fechavencimiento: "asc" },
          select: { idlote: true, fechavencimiento: true },
        },
      },
    });
    const porId = new Map(productos.map((p) => [p.idproducto, p]));

    const detalles = items.map(({ idproducto, cantidad }) => {
      const producto = porId.get(idproducto);
      if (!producto) throw new DomainError("Uno de los productos del carrito ya no existe.");

      const lote = elegirLote(producto.lote, hoy);
      if (!lote) throw new DomainError(`"${producto.nombre}" no tiene un lote vigente. Registre una compra para venderlo.`);

      const preciounitario = producto.precioventa.toNumber();
      return { cantidad, preciounitario, subtotal: calcularSubtotal(preciounitario, cantidad), idlote: lote.idlote };
    });

    const total = calcularTotal(detalles.map((d) => d.subtotal));

    // RN02: la dirección se guarda solo cuando hay envío a domicilio.
    if (input.domicilio && input.idcliente !== null) {
      await tx.cliente.update({ where: { idcliente: input.idcliente }, data: { direccion: input.direccion } });
    }

    const venta = await tx.venta.create({
      data: {
        fechaventa: hoy,
        total,
        idcliente: input.idcliente,
        idempleado: input.idempleado,
        detalleventa: { create: detalles },
        pago: { create: { monto: total, fechapago: hoy, metodopago: input.metodopago } },
      },
    });
    return venta.idventa;
  });
}

export async function list(limit = 100): Promise<VentaResumen[]> {
  const rows = await db.venta.findMany({
    orderBy: { idventa: "desc" },
    take: limit,
    include: { cliente: true, empleado: true, pago: true },
  });
  return rows.map((r) => ({
    id: r.idventa,
    fecha: r.fechaventa,
    total: r.total.toNumber(),
    cliente: r.cliente ? fullName(r.cliente.nombre, r.cliente.apellido) : "No registrado",
    empleado: fullName(r.empleado.nombre, r.empleado.apellido),
    metodopago: r.pago?.metodopago ?? null,
  }));
}

export type Comprobante = Omit<VentaResumen, "cliente"> & {
  cliente: { nombre: string; telefono: string | null; direccion: string | null } | null;
  items: { id: number; producto: string; lote: number; cantidad: number; preciounitario: number; subtotal: number }[];
};

export async function getComprobante(id: number): Promise<Comprobante | null> {
  const r = await db.venta.findUnique({
    where: { idventa: id },
    include: {
      cliente: true,
      empleado: true,
      pago: true,
      detalleventa: { orderBy: { iddetalleventa: "asc" }, include: { lote: { include: { producto: true } } } },
    },
  });
  if (!r) return null;

  return {
    id: r.idventa,
    fecha: r.fechaventa,
    total: r.total.toNumber(),
    empleado: fullName(r.empleado.nombre, r.empleado.apellido),
    metodopago: r.pago?.metodopago ?? null,
    cliente: r.cliente && {
      nombre: fullName(r.cliente.nombre, r.cliente.apellido),
      telefono: r.cliente.telefono,
      direccion: r.cliente.direccion,
    },
    items: r.detalleventa.map((d) => ({
      id: d.iddetalleventa,
      producto: d.lote.producto.nombre,
      lote: d.idlote,
      cantidad: d.cantidad,
      preciounitario: d.preciounitario.toNumber(),
      subtotal: d.subtotal.toNumber(),
    })),
  };
}
