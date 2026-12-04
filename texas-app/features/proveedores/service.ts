import { db } from "@/lib/db";
import type { ProveedorInput } from "./schema";

export type Proveedor = { id: number; nombre: string; telefono: string; direccion: string };

type Row = { idproveedor: number; nombrerazonsocial: string; telefono: string; direccion: string };
const toProveedor = (r: Row): Proveedor => ({
  id: r.idproveedor,
  nombre: r.nombrerazonsocial,
  telefono: r.telefono,
  direccion: r.direccion,
});

export async function list(): Promise<Proveedor[]> {
  const rows = await db.proveedor.findMany({ orderBy: { nombrerazonsocial: "asc" } });
  return rows.map(toProveedor);
}

export async function get(id: number) {
  const row = await db.proveedor.findUnique({ where: { idproveedor: id } });
  return row && toProveedor(row);
}

export const create = (data: ProveedorInput) => db.proveedor.create({ data });

export const update = (id: number, data: ProveedorInput) => db.proveedor.update({ where: { idproveedor: id }, data });

/** Un proveedor con compras registradas no se puede borrar (conserva el historial de costos, RN18). */
export const remove = (id: number) => db.proveedor.delete({ where: { idproveedor: id } });
