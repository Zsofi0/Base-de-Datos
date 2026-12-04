"use client";

import { useState } from "react";
import { ChartCard, EmptyChart } from "@/components/charts/chart-card";
import { arcPath, pieArcs, round } from "@/components/charts/scales";
import { labelOn, seriesColor } from "@/components/charts/series";
import { TooltipBox, useChartTooltip } from "@/components/charts/use-chart";
import { formatMoney } from "@/lib/format";
import { cn } from "@/lib/utils";
import type { CategoriaVentas } from "../service";

const SIZE = 200;
const CENTER = SIZE / 2;
const RADIUS = 92;
/** Una porción menor a este % no lleva etiqueta dentro (no cabría); su valor está en la tabla y el tooltip. */
const MIN_LABEL_PCT = 8;

const pct = (value: number) => `${value.toLocaleString("es-BO", { maximumFractionDigits: 1 })}%`;

export function CategoryPie({ data }: { data: CategoriaVentas[] }) {
  const [active, setActive] = useState<number | null>(null);
  const { containerRef, tip, showAtClient, showAtElement, hide } = useChartTooltip<number>();

  const totalMonto = data.reduce((acc, d) => acc + d.monto, 0);
  const totalUnidades = data.reduce((acc, d) => acc + d.unidades, 0);
  const share = (d: CategoriaVentas) => (totalMonto > 0 ? (d.monto / totalMonto) * 100 : 0);
  const arcs = pieArcs(data.map((d) => d.monto));

  const leave = () => {
    setActive(null);
    hide();
  };

  return (
    <ChartCard title="Ventas por categoría" subtitle="Porcentaje del monto vendido, histórico">
      {data.length === 0 ? (
        <EmptyChart />
      ) : (
        <div className="grid items-center gap-5 @xl:grid-cols-[13rem_1fr]">
          <div ref={containerRef} className="relative mx-auto w-full max-w-52">
            <svg viewBox={`0 0 ${SIZE} ${SIZE}`} role="img" aria-label="Gráfico de tarta: porcentaje de ventas por categoría">
              {data.map((d, i) => {
                const arc = arcs[i];
                const dim = active !== null && active !== i;
                const lift = active === i ? 4 : 0;
                const labelR = RADIUS * 0.62;
                return (
                  <g
                    key={d.nombre}
                    tabIndex={0}
                    aria-label={`${d.nombre}: ${pct(share(d))}, ${d.unidades} unidades, ${formatMoney(d.monto)}`}
                    className="outline-none transition-[transform,opacity] duration-150"
                    style={{
                      transform: `translate(${round(Math.cos(arc.mid) * lift)}px, ${round(Math.sin(arc.mid) * lift)}px)`,
                      opacity: dim ? 0.55 : 1,
                    }}
                    onPointerMove={(e) => {
                      setActive(i);
                      showAtClient(e.clientX, e.clientY, i);
                    }}
                    onPointerLeave={leave}
                    onFocus={(e) => {
                      setActive(i);
                      showAtElement(e.currentTarget, i);
                    }}
                    onBlur={leave}
                  >
                    {data.length === 1 ? (
                      <circle cx={CENTER} cy={CENTER} r={RADIUS} fill={seriesColor(d.slot)} />
                    ) : (
                      // El trazo del color de la tarjeta es la separación de 2px entre porciones.
                      <path d={arcPath(CENTER, CENTER, RADIUS, arc)} fill={seriesColor(d.slot)} stroke="var(--card)" strokeWidth={2} />
                    )}
                    {share(d) >= MIN_LABEL_PCT && (
                      <text
                        x={round(CENTER + Math.cos(arc.mid) * (data.length === 1 ? 0 : labelR))}
                        y={round(CENTER + Math.sin(arc.mid) * (data.length === 1 ? 0 : labelR))}
                        textAnchor="middle"
                        dominantBaseline="central"
                        fontSize={12}
                        fontWeight={600}
                        fill={labelOn(d.slot)}
                        className="pointer-events-none select-none"
                      >
                        {pct(share(d))}
                      </text>
                    )}
                  </g>
                );
              })}
            </svg>
            {tip && (
              <TooltipBox x={tip.x} y={tip.y} flip={tip.flip}>
                <p className="font-semibold tabular-nums">{formatMoney(data[tip.data].monto)}</p>
                <p className="text-xs text-muted-foreground">
                  {data[tip.data].nombre} · {pct(share(data[tip.data]))} · {data[tip.data].unidades} unid.
                </p>
              </TooltipBox>
            )}
          </div>

          {/* La tabla es la leyenda y también la vista alternativa con todos los valores. */}
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b text-left text-xs uppercase tracking-wide text-muted-foreground">
                <th className="py-1.5 font-medium">Categoría</th>
                <th className="py-1.5 text-right font-medium">%</th>
                <th className="py-1.5 text-right font-medium">Unid.</th>
                <th className="py-1.5 text-right font-medium">Monto</th>
              </tr>
            </thead>
            <tbody>
              {data.map((d, i) => (
                <tr
                  key={d.nombre}
                  className={cn("border-b border-border/60 transition-colors", active === i && "bg-muted")}
                  onPointerEnter={() => setActive(i)}
                  onPointerLeave={() => setActive(null)}
                >
                  <td className="py-1.5">
                    <span className="mr-2 inline-block size-2.5 rounded-sm align-baseline" style={{ background: seriesColor(d.slot) }} />
                    {d.nombre}
                  </td>
                  <td className="py-1.5 text-right tabular-nums">{pct(share(d))}</td>
                  <td className="py-1.5 text-right tabular-nums">{d.unidades}</td>
                  <td className="py-1.5 text-right tabular-nums">{formatMoney(d.monto)}</td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr className="font-semibold">
                <td className="py-1.5">Total</td>
                <td className="py-1.5 text-right tabular-nums">100%</td>
                <td className="py-1.5 text-right tabular-nums">{totalUnidades}</td>
                <td className="py-1.5 text-right tabular-nums">{formatMoney(totalMonto)}</td>
              </tr>
            </tfoot>
          </table>
        </div>
      )}
    </ChartCard>
  );
}
