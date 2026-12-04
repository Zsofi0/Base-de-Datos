import { notFound } from "next/navigation";

/** Convierte el segmento `[id]` de la URL en número o responde 404. */
export function parseId(raw: string): number {
  const id = Number(raw);
  if (!Number.isInteger(id) || id <= 0) notFound();
  return id;
}
