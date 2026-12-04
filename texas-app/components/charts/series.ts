/** Color de una serie categórica. Más allá de 5 series se agrupa en "Otras" (gris). */
export const MAX_SERIES = 5;

export const seriesColor = (slot: number | null) =>
  slot === null ? "var(--series-other)" : `var(--series-${slot + 1})`;

/** Texto dentro de un relleno: blanco, salvo sobre mostaza (serie 2) y gris, que llevan texto oscuro. */
export const labelOn = (slot: number | null) => (slot === null || slot === 1 ? "#0b0b0b" : "#ffffff");
