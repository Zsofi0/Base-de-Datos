import { db } from "@/lib/db";
import type { ClienteInput } from "./schema";

export type Cliente = {
  id: number;
  nombre: string | null;
  apellido: string | null;
  genero: string | null;
  telefono: string | null;
  direccion: string | null;
};

const toCliente = (r: {
  idcliente: number;
  nombre: string | null;
  apellido: string | null;
  genero: string | null;
  telefono: string | null;
  direccion: string | null;
}): Cliente => ({ ...r, id: r.idcliente });

export async function list(): Promise<Cliente[]> {
  const rows = await db.cliente.findMany({ orderBy: [{ nombre: "asc" }, { apellido: "asc" }] });
  return rows.map(toCliente);
}

export async function get(id: number) {
  const row = await db.cliente.findUnique({ where: { idcliente: id } });
  return row && toCliente(row);
}

export const create = (data: ClienteInput) => db.cliente.create({ data });

export const update = (id: number, data: ClienteInput) => db.cliente.update({ where: { idcliente: id }, data });

/** Un cliente con ventas no se puede borrar: el historial de ventas se conserva (RN03). */
export const remove = (id: number) => db.cliente.delete({ where: { idcliente: id } });
