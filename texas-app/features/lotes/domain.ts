import { DIAS_POR_VENCER } from "@/lib/constants";

export type EstadoLote = "Vigente" | "Por vencer" | "Vencido";

const DAY_MS = 86_400_000;

/** RN07: estado de conservación según la fecha de vencimiento. */
export function estadoLote(fechavencimiento: Date, hoy: Date): EstadoLote {
  const dias = Math.floor((fechavencimiento.getTime() - hoy.getTime()) / DAY_MS);
  if (dias < 0) return "Vencido";
  return dias <= DIAS_POR_VENCER ? "Por vencer" : "Vigente";
}
