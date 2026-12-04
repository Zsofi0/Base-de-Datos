import { io } from "next/cache";

/**
 * Hoy (fecha local) como medianoche UTC, para comparar con columnas DATE.
 * Es asíncrona porque Cache Components exige marcar la lectura de la hora actual con `io()`.
 */
export async function today(): Promise<Date> {
  await io();
  const now = new Date();
  return new Date(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()));
}
