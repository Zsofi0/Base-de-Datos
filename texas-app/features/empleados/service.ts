import { db } from "@/lib/db";
import type { EmpleadoInput } from "./schema";

export type Empleado = {
  id: number;
  nombre: string;
  apellido: string;
  genero: string;
  telefono: string;
  documentoidentidad: string;
  fechacontratacion: Date;
  cargo: string;
};

type Row = Omit<Empleado, "id"> & { idempleado: number };
const toEmpleado = (r: Row): Empleado => ({ ...r, id: r.idempleado });

export async function list(): Promise<Empleado[]> {
  const rows = await db.empleado.findMany({ orderBy: [{ nombre: "asc" }, { apellido: "asc" }] });
  return rows.map(toEmpleado);
}

export async function get(id: number) {
  const row = await db.empleado.findUnique({ where: { idempleado: id } });
  return row && toEmpleado(row);
}

export const create = (data: EmpleadoInput) => db.empleado.create({ data });

export const update = (id: number, data: EmpleadoInput) => db.empleado.update({ where: { idempleado: id }, data });

/** RN21: un empleado que registró ventas no se puede borrar. */
export const remove = (id: number) => db.empleado.delete({ where: { idempleado: id } });
