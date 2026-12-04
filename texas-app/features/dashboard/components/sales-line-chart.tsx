"use client";

import { useState } from "react";
import { ChartCard, EmptyChart } from "@/components/charts/chart-card";
import { axisLabel, niceScale } from "@/components/charts/scales";
import { TooltipBox, useChartTooltip, useElementWidth } from "@/components/charts/use-chart";
import { formatMoney } from "@/lib/format";
import type { VentaDiaria } from "../service";

const HEIGHT = 260;
const MARGIN = { top: 22, right: 16, bottom: 28, left: 52 };
const COLOR = "var(--series-1)";

const formatDay = (fecha: string, long = false) =>
  new Date(`${fecha}T00:00:00Z`).toLocaleDateString("es-BO", {
    day: "numeric",
    month: "short",
    ...(long ? { weekday: "short" } : {}),
    timeZone: "UTC",
  });

export function SalesLineChart({ data }: { data: VentaDiaria[] }) {
  const [wrapperRef, width] = useElementWidth<HTMLDivElement>();
  const { containerRef, tip, showAt, hide } = useChartTooltip<number>();
  const [active, setActive] = useState<number | null>(null);

  const total = data.reduce((acc, d) => acc + d.monto, 0);
  const cantidad = data.reduce((acc, d) => acc + d.ventas, 0);

  const innerW = Math.max(width - MARGIN.left - MARGIN.right, 0);
  const innerH = HEIGHT - MARGIN.top - MARGIN.bottom;
  const { step, top } = niceScale(Math.max(...data.map((d) => d.monto), 0));
  const ticks = Array.from({ length: Math.round(top / step) + 1 }, (_, i) => i * step);

  const x = (i: number) => MARGIN.left + (data.length > 1 ? (i / (data.length - 1)) * innerW : innerW / 2);
  const y = (v: number) => MARGIN.top + innerH - (v / top) * innerH;

  const linePath = data.map((d, i) => `${i === 0 ? "M" : "L"} ${x(i)} ${y(d.monto)}`).join(" ");
  const areaPath = data.length ? `${linePath} L ${x(data.length - 1)} ${y(0)} L ${x(0)} ${y(0)} Z` : "";

  const max = data.reduce((best, d, i) => (d.monto > data[best].monto ? i : best), 0);
  const last = data.length - 1;

  function activate(index: number, anchor?: { x: number; y: number }) {
    const clamped = Math.min(Math.max(index, 0), last);
    setActive(clamped);
    showAt(anchor?.x ?? x(clamped), anchor?.y ?? y(data[clamped].monto), clamped);
  }

  function handlePointerMove(event: React.PointerEvent<SVGRectElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    const ratio = innerW > 0 ? (event.clientX - rect.left) / innerW : 0;
    activate(Math.round(ratio * last));
  }

  function handleKeyDown(event: React.KeyboardEvent) {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    activate((active ?? last) + (event.key === "ArrowRight" ? 1 : -1));
  }

  const leave = () => {
    setActive(null);
    hide();
  };

  const hasSales = total > 0;

  return (
    <ChartCard
      title="Ventas de los últimos 30 días"
      subtitle={`Total vendido por día · ${formatMoney(total)} en ${cantidad} ${cantidad === 1 ? "venta" : "ventas"}`}
    >
      {data.length === 0 ? (
        <EmptyChart />
      ) : (
        <>
          <div ref={wrapperRef} className="w-full" style={{ height: HEIGHT }}>
            <div ref={containerRef} className="relative">
              {width > 0 && (
                <svg
                  width={width}
                  height={HEIGHT}
                  role="img"
                  aria-label={`Gráfico de líneas: ventas por día de los últimos 30 días. Total ${formatMoney(total)}.`}
                  tabIndex={0}
                  className="rounded-md outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
                  onKeyDown={handleKeyDown}
                  onFocus={() => activate(last)}
                  onBlur={leave}
                >
                  {ticks.map((tick) => (
                    <g key={tick}>
                      <line x1={MARGIN.left} x2={width - MARGIN.right} y1={y(tick)} y2={y(tick)} stroke={tick === 0 ? "var(--input)" : "var(--border)"} strokeWidth={1} />
                      <text x={MARGIN.left - 8} y={y(tick)} textAnchor="end" dominantBaseline="central" fontSize={11} fill="var(--muted-foreground)">
                        {axisLabel(tick, top)}
                      </text>
                    </g>
                  ))}

                  {data.map((d, i) =>
                    (data.length - 1 - i) % 7 === 0 ? (
                      <text key={d.fecha} x={x(i)} y={HEIGHT - 8} textAnchor={i === 0 ? "start" : i === last ? "end" : "middle"} fontSize={11} fill="var(--muted-foreground)">
                        {formatDay(d.fecha)}
                      </text>
                    ) : null,
                  )}

                  <path d={areaPath} fill={COLOR} opacity={0.1} />
                  <path d={linePath} fill="none" stroke={COLOR} strokeWidth={2} strokeLinejoin="round" strokeLinecap="round" />

                  {/* Marcas selectivas: el día de mayor venta (con valor) y el día de hoy. */}
                  {hasSales && max !== last && (
                    <>
                      <circle cx={x(max)} cy={y(data[max].monto)} r={4} fill={COLOR} stroke="var(--card)" strokeWidth={2} />
                      <text x={x(max)} y={y(data[max].monto) - 10} textAnchor={x(max) > width - 70 ? "end" : "middle"} fontSize={11} fontWeight={600} fill="var(--foreground)">
                        {formatMoney(data[max].monto)}
                      </text>
                    </>
                  )}
                  <circle cx={x(last)} cy={y(data[last].monto)} r={4} fill={COLOR} stroke="var(--card)" strokeWidth={2} />

                  {active !== null && (
                    <>
                      <line x1={x(active)} x2={x(active)} y1={MARGIN.top} y2={y(0)} stroke="var(--input)" strokeWidth={1} />
                      <circle cx={x(active)} cy={y(data[active].monto)} r={5} fill={COLOR} stroke="var(--card)" strokeWidth={2} />
                    </>
                  )}

                  {/* Capa de interacción: más ancha que la línea; el cursor encuentra el día más cercano. */}
                  <rect x={MARGIN.left} y={MARGIN.top} width={innerW} height={innerH} fill="transparent" onPointerMove={handlePointerMove} onPointerLeave={leave} />
                </svg>
              )}
              {tip && (
                <TooltipBox x={tip.x} y={tip.y} flip={tip.flip}>
                  <p className="font-semibold tabular-nums">{formatMoney(data[tip.data].monto)}</p>
                  <p className="text-xs text-muted-foreground">
                    {formatDay(data[tip.data].fecha, true)} · {data[tip.data].ventas} {data[tip.data].ventas === 1 ? "venta" : "ventas"}
                  </p>
                </TooltipBox>
              )}
            </div>
          </div>

          <details className="mt-3 text-sm">
            <summary className="cursor-pointer text-muted-foreground hover:text-foreground">Ver tabla de datos</summary>
            <div className="mt-2 max-h-60 overflow-y-auto rounded-md border">
              <table className="w-full">
                <thead className="sticky top-0 bg-muted text-left text-xs uppercase tracking-wide text-muted-foreground">
                  <tr>
                    <th className="px-3 py-1.5 font-medium">Día</th>
                    <th className="px-3 py-1.5 text-right font-medium">Ventas</th>
                    <th className="px-3 py-1.5 text-right font-medium">Total</th>
                  </tr>
                </thead>
                <tbody>
                  {[...data].reverse().map((d) => (
                    <tr key={d.fecha} className="border-t border-border/60">
                      <td className="px-3 py-1">{formatDay(d.fecha, true)}</td>
                      <td className="px-3 py-1 text-right tabular-nums">{d.ventas}</td>
                      <td className="px-3 py-1 text-right tabular-nums">{formatMoney(d.monto)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </details>
        </>
      )}
    </ChartCard>
  );
}
