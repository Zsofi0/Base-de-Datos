"use client";

import { useState } from "react";
import { ChartCard, EmptyChart } from "@/components/charts/chart-card";
import { axisLabel, columnPath, niceScale, round } from "@/components/charts/scales";
import { TooltipBox, useChartTooltip, useElementWidth } from "@/components/charts/use-chart";
import { formatMoney } from "@/lib/format";
import type { MesComprasVentas } from "../service";

const HEIGHT = 260;
const MARGIN = { top: 16, right: 16, bottom: 28, left: 52 };
const MAX_BAR = 24;
const GAP = 2;
const SERIES = [
  { key: "ventas", label: "Ventas", color: "var(--series-1)" },
  { key: "compras", label: "Compras", color: "var(--series-3)" },
] as const;

const monthDate = (mes: string) => {
  const [year, month] = mes.split("-").map(Number);
  return new Date(Date.UTC(year, month - 1, 1));
};
const shortMonth = (mes: string, withYear: boolean) =>
  monthDate(mes).toLocaleDateString("es-BO", { month: "short", ...(withYear ? { year: "2-digit" } : {}), timeZone: "UTC" });
const longMonth = (mes: string) => {
  const text = monthDate(mes).toLocaleDateString("es-BO", { month: "long", year: "numeric", timeZone: "UTC" });
  return text.charAt(0).toUpperCase() + text.slice(1); // "diciembre de 2026" → "Diciembre de 2026"
};

const signed = (value: number) => `${value > 0 ? "+" : value < 0 ? "−" : ""}${formatMoney(Math.abs(value))}`;

export function PurchasesVsSalesChart({ data }: { data: MesComprasVentas[] }) {
  const [wrapperRef, width] = useElementWidth<HTMLDivElement>();
  const { containerRef, tip, showAt, hide } = useChartTooltip<number>();
  const [active, setActive] = useState<number | null>(null);

  const n = data.length;
  const innerW = Math.max(width - MARGIN.left - MARGIN.right, 0);
  const innerH = HEIGHT - MARGIN.top - MARGIN.bottom;
  const band = n > 0 ? innerW / n : 0;
  const { step, top } = niceScale(Math.max(...data.flatMap((d) => [d.ventas, d.compras]), 0));
  const ticks = Array.from({ length: Math.round(top / step) + 1 }, (_, i) => i * step);
  const y = (v: number) => MARGIN.top + innerH - (v / top) * innerH;

  const barW = Math.min(MAX_BAR, Math.max(band * 0.3, 4));
  const pairW = barW * 2 + GAP;
  const centerX = (i: number) => MARGIN.left + (i + 0.5) * band;

  const current = data[n - 1];

  function activate(index: number) {
    const i = Math.min(Math.max(index, 0), n - 1);
    setActive(i);
    showAt(centerX(i), y(Math.max(data[i].ventas, data[i].compras)), i);
  }

  function handleKeyDown(event: React.KeyboardEvent) {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    activate((active ?? n - 1) + (event.key === "ArrowRight" ? 1 : -1));
  }

  const leave = () => {
    setActive(null);
    hide();
  };

  return (
    <ChartCard
      title="Compras frente a ventas"
      subtitle={
        current
          ? `${longMonth(current.mes)}: ventas ${formatMoney(current.ventas)} · compras ${formatMoney(current.compras)} · ventas − compras ${signed(current.ventas - current.compras)}`
          : undefined
      }
    >
      {n === 0 ? (
        <EmptyChart />
      ) : (
        <>
          <ul className="mb-3 flex gap-4 text-sm text-muted-foreground">
            {SERIES.map((s) => (
              <li key={s.key} className="flex items-center gap-1.5">
                <span className="size-2.5 rounded-sm" style={{ background: s.color }} />
                {s.label}
              </li>
            ))}
          </ul>

          <div ref={wrapperRef} className="w-full" style={{ height: HEIGHT }}>
            <div ref={containerRef} className="relative">
              {width > 0 && (
                <svg
                  width={width}
                  height={HEIGHT}
                  role="img"
                  aria-label="Gráfico de columnas: ventas y compras por mes, últimos 6 meses"
                  tabIndex={0}
                  className="rounded-md outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
                  onKeyDown={handleKeyDown}
                  onFocus={() => activate(n - 1)}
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

                  {data.map((d, i) => {
                    const x0 = round(centerX(i) - pairW / 2);
                    return (
                      <g key={d.mes}>
                        {active === i && (
                          <rect x={round(MARGIN.left + i * band)} y={MARGIN.top} width={round(band)} height={innerH} fill="var(--muted)" opacity={0.6} />
                        )}
                        {SERIES.map((s, k) => {
                          const h = round((d[s.key] / top) * innerH);
                          return h > 0 ? (
                            <path key={s.key} d={columnPath(round(x0 + k * (barW + GAP)), round(y(d[s.key])), round(barW), h)} fill={s.color} />
                          ) : null;
                        })}
                        <text x={round(centerX(i))} y={HEIGHT - 8} textAnchor="middle" fontSize={11} fill="var(--muted-foreground)">
                          {shortMonth(d.mes, i === 0 || monthDate(d.mes).getUTCMonth() === 0)}
                        </text>
                        {/* Zona de interacción: toda la banda del mes, mucho mayor que las columnas. */}
                        <rect
                          x={round(MARGIN.left + i * band)}
                          y={MARGIN.top}
                          width={round(band)}
                          height={innerH}
                          fill="transparent"
                          onPointerMove={() => activate(i)}
                          onPointerLeave={leave}
                        />
                      </g>
                    );
                  })}
                </svg>
              )}
              {tip && (
                <TooltipBox x={tip.x} y={tip.y} flip={tip.flip}>
                  <p className="text-xs font-medium text-muted-foreground">{longMonth(data[tip.data].mes)}</p>
                  {SERIES.map((s) => (
                    <p key={s.key} className="flex items-center gap-2 tabular-nums">
                      <span className="h-0.5 w-3 rounded" style={{ background: s.color }} />
                      <span className="font-semibold">{formatMoney(data[tip.data][s.key])}</span>
                      <span className="text-xs text-muted-foreground">{s.label}</span>
                    </p>
                  ))}
                  <p className="mt-1 border-t pt-1 text-xs text-muted-foreground tabular-nums">
                    Ventas − compras: {signed(data[tip.data].ventas - data[tip.data].compras)}
                  </p>
                </TooltipBox>
              )}
            </div>
          </div>

          <details className="mt-3 text-sm">
            <summary className="cursor-pointer text-muted-foreground hover:text-foreground">Ver tabla de datos</summary>
            <div className="mt-2 overflow-hidden rounded-md border">
              <table className="w-full">
                <thead className="bg-muted text-left text-xs uppercase tracking-wide text-muted-foreground">
                  <tr>
                    <th className="px-3 py-1.5 font-medium">Mes</th>
                    <th className="px-3 py-1.5 text-right font-medium">Ventas</th>
                    <th className="px-3 py-1.5 text-right font-medium">Compras</th>
                    <th className="px-3 py-1.5 text-right font-medium">Ventas − compras</th>
                  </tr>
                </thead>
                <tbody>
                  {[...data].reverse().map((d) => (
                    <tr key={d.mes} className="border-t border-border/60">
                      <td className="px-3 py-1">{longMonth(d.mes)}</td>
                      <td className="px-3 py-1 text-right tabular-nums">{formatMoney(d.ventas)}</td>
                      <td className="px-3 py-1 text-right tabular-nums">{formatMoney(d.compras)}</td>
                      <td className="px-3 py-1 text-right tabular-nums">{signed(d.ventas - d.compras)}</td>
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
