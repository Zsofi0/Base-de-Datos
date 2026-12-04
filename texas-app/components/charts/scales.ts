/** Matemática pura de los gráficos (sin React), para mantener los componentes simples. */

/** Escala "bonita": paso redondo y tope múltiplo del paso (0 / 500 / 1.000 / 1.500). */
export function niceScale(max: number, intervals = 4): { step: number; top: number } {
  if (max <= 0) return { step: 25, top: 100 };
  const raw = max / intervals;
  const exp = 10 ** Math.floor(Math.log10(raw));
  const f = raw / exp;
  const step = (f <= 1 ? 1 : f <= 2 ? 2 : f <= 5 ? 5 : 10) * exp;
  return { step, top: step * Math.ceil(max / step) };
}

export type Arc = { start: number; end: number; mid: number };

/** Ángulos (radianes) de cada porción de un gráfico de tarta; empieza arriba y avanza en sentido horario. */
export function pieArcs(values: number[]): Arc[] {
  const total = values.reduce((a, b) => a + b, 0);
  let angle = -Math.PI / 2;
  return values.map((value) => {
    const sweep = total > 0 ? (value / total) * Math.PI * 2 : 0;
    const arc = { start: angle, end: angle + sweep, mid: angle + sweep / 2 };
    angle += sweep;
    return arc;
  });
}

/** Redondea a 2 decimales: `Math.cos/sin` difieren en el último dígito entre servidor y navegador (hidratación). */
export const round = (value: number) => Math.round(value * 100) / 100;

export function arcPath(cx: number, cy: number, r: number, { start, end }: Arc): string {
  const x1 = round(cx + r * Math.cos(start));
  const y1 = round(cy + r * Math.sin(start));
  const x2 = round(cx + r * Math.cos(end));
  const y2 = round(cy + r * Math.sin(end));
  const large = end - start > Math.PI ? 1 : 0;
  return `M ${cx} ${cy} L ${x1} ${y1} A ${r} ${r} 0 ${large} 1 ${x2} ${y2} Z`;
}

/** Etiqueta del eje Y: números completos bajo 10.000, compactos (K) desde ahí; un solo estilo por eje. */
export const axisLabel = (value: number, top: number) =>
  top >= 10_000 ? `${value / 1000}K` : value.toLocaleString("es-BO");

/** Columna con las esquinas superiores redondeadas y la base recta sobre la línea base. */
export function columnPath(x: number, y: number, w: number, h: number, r = 4): string {
  const rr = Math.min(r, h, w / 2);
  return `M ${x} ${y + h} L ${x} ${y + rr} Q ${x} ${y} ${x + rr} ${y} L ${x + w - rr} ${y} Q ${x + w} ${y} ${x + w} ${y + rr} L ${x + w} ${y + h} Z`;
}
