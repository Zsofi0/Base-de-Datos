const DAY_MS = 86_400_000;

export type PeriodosMes = {
  inicioMes: Date;
  /** Mismo tramo del mes anterior (día 1 hasta el mismo día del mes), para comparar peras con peras. */
  inicioMesAnterior: Date;
  finMesAnterior: Date;
};

/** `hoy` es medianoche UTC. Si el mes anterior es más corto, el tramo se recorta a su último día. */
export function periodosMes(hoy: Date): PeriodosMes {
  const inicioMes = new Date(Date.UTC(hoy.getUTCFullYear(), hoy.getUTCMonth(), 1));
  const inicioMesAnterior = new Date(Date.UTC(hoy.getUTCFullYear(), hoy.getUTCMonth() - 1, 1));
  const ultimoDiaAnterior = new Date(inicioMes.getTime() - DAY_MS);
  const mismoDia = new Date(inicioMesAnterior.getTime() + (hoy.getUTCDate() - 1) * DAY_MS);
  return { inicioMes, inicioMesAnterior, finMesAnterior: mismoDia < ultimoDiaAnterior ? mismoDia : ultimoDiaAnterior };
}

/** Variación porcentual; `null` si no hay base de comparación. */
export function variacionPct(actual: number, anterior: number): number | null {
  return anterior > 0 ? ((actual - anterior) / anterior) * 100 : null;
}
