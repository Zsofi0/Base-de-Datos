import { db } from "@/lib/db";
import type { ProductoInput } from "./schema";

export type Producto = {
  id: number;
  nombre: string;
  peso: number;
  presentacion: string;
  precioventa: number;
  idcategoria: number;
  categoria: string;
};

export type ProductoCatalogo = Producto & {
  /** Tiene al menos un lote sin vencer (RN07), por lo tanto se puede vender. */
  disponible: boolean;
};

type Row = {
  idproducto: number;
  nombre: string;
  peso: { toNumber(): number };
  presentacion: string;
  precioventa: { toNumber(): number };
  idcategoria: number;
  categoria: { nombrecategoria: string };
};

const toProducto = (r: Row): Producto => ({
  id: r.idproducto,
  nombre: r.nombre,
  peso: r.peso.toNumber(),
  presentacion: r.presentacion,
  precioventa: r.precioventa.toNumber(),
  idcategoria: r.idcategoria,
  categoria: r.categoria.nombrecategoria,
});

export async function list(): Promise<Producto[]> {
  const rows = await db.producto.findMany({
    orderBy: [{ categoria: { nombrecategoria: "asc" } }, { nombre: "asc" }],
    include: { categoria: true },
  });
  return rows.map(toProducto);
}

export async function get(id: number) {
  const row = await db.producto.findUnique({ where: { idproducto: id }, include: { categoria: true } });
  return row && toProducto(row);
}

/** Productos para el punto de venta, marcando cuáles tienen lote vigente a la fecha `hoy`. */
export async function listCatalogo(hoy: Date): Promise<ProductoCatalogo[]> {
  const rows = await db.producto.findMany({
    orderBy: [{ categoria: { nombrecategoria: "asc" } }, { nombre: "asc" }],
    include: {
      categoria: true,
      lote: { where: { fechavencimiento: { gte: hoy } }, select: { idlote: true }, take: 1 },
    },
  });
  return rows.map((r) => ({ ...toProducto(r), disponible: r.lote.length > 0 }));
}

export const create = (data: ProductoInput) => db.producto.create({ data });

export const update = (id: number, data: ProductoInput) => db.producto.update({ where: { idproducto: id }, data });

/** Un producto con lotes no se puede borrar (FK en la BD). */
export const remove = (id: number) => db.producto.delete({ where: { idproducto: id } });
