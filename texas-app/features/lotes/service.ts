import { db } from "@/lib/db";
import type { LoteInput } from "./schema";

export type Lote = {
  id: number;
  idproducto: number;
  producto: string;
  fechaelaboracion: Date;
  fechavencimiento: Date;
  /** RN22: proveedores a los que se compró este lote. */
  proveedores: string[];
};

type Row = {
  idlote: number;
  idproducto: number;
  fechaelaboracion: Date;
  fechavencimiento: Date;
  producto: { nombre: string };
  detallecompra: { compra: { proveedor: { nombrerazonsocial: string } } }[];
};

const include = {
  producto: { select: { nombre: true } },
  detallecompra: { select: { compra: { select: { proveedor: { select: { nombrerazonsocial: true } } } } } },
} as const;

const toLote = (r: Row): Lote => ({
  id: r.idlote,
  idproducto: r.idproducto,
  producto: r.producto.nombre,
  fechaelaboracion: r.fechaelaboracion,
  fechavencimiento: r.fechavencimiento,
  proveedores: [...new Set(r.detallecompra.map((d) => d.compra.proveedor.nombrerazonsocial))],
});

export async function list(): Promise<Lote[]> {
  const rows = await db.lote.findMany({ orderBy: { fechavencimiento: "desc" }, include });
  return rows.map(toLote);
}

export async function get(id: number) {
  const row = await db.lote.findUnique({ where: { idlote: id }, include });
  return row && toLote(row);
}

export const create = (data: LoteInput) => db.lote.create({ data });

export const update = (id: number, data: LoteInput) => db.lote.update({ where: { idlote: id }, data });

/** Un lote usado en compras o ventas no se puede borrar: la BD lo impide. */
export const remove = (id: number) => db.lote.delete({ where: { idlote: id } });
