import { db } from "@/lib/db";
import type { CategoriaInput } from "./schema";

export type Categoria = { id: number; nombre: string; productos: number };

export async function list(): Promise<Categoria[]> {
  const rows = await db.categoria.findMany({
    orderBy: { nombrecategoria: "asc" },
    include: { _count: { select: { producto: true } } },
  });
  return rows.map((r) => ({ id: r.idcategoria, nombre: r.nombrecategoria, productos: r._count.producto }));
}

export async function get(id: number) {
  const row = await db.categoria.findUnique({ where: { idcategoria: id } });
  return row && { id: row.idcategoria, nombre: row.nombrecategoria };
}

export const create = (data: CategoriaInput) => db.categoria.create({ data });

export const update = (id: number, data: CategoriaInput) =>
  db.categoria.update({ where: { idcategoria: id }, data });

/** RN05: una categoría con productos no se puede borrar (FK RESTRICT en la BD). */
export const remove = (id: number) => db.categoria.delete({ where: { idcategoria: id } });
