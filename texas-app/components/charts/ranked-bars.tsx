"use client";

import { TooltipBox, useChartTooltip } from "./use-chart";

export type RankedItem = {
  key: string;
  label: string;
  value: number;
  /** Texto del valor, mostrado en la punta de la barra. */
  display: string;
  /** Tooltip: primera línea (el valor, en negrita) y segunda (contexto). */
  title: string;
  detail: string;
};

/**
 * Ranking en barras horizontales de un solo color (una serie): crecen desde una línea base común
 * y llevan su valor en la punta. `maxBarPct` deja sitio al texto del valor. En tarjetas angostas el nombre
 * va encima de la barra para no cortarse (container query del `ChartCard`).
 */
export function RankedBars({ items, maxBarPct = 82 }: { items: RankedItem[]; maxBarPct?: number }) {
  const { containerRef, tip, showAtClient, showAtElement, hide } = useChartTooltip<RankedItem>();
  const max = Math.max(...items.map((i) => i.value), 1);

  return (
    <div ref={containerRef} className="relative">
      <ol className="space-y-0.5">
        {items.map((item, index) => (
          <li
            key={item.key}
            tabIndex={0}
            aria-label={`${index + 1}. ${item.label}: ${item.display}. ${item.detail}`}
            className="grid grid-cols-1 gap-1 rounded-md px-1 py-1.5 @md:grid-cols-[minmax(6rem,38%)_1fr] @md:items-center @md:gap-3 outline-none transition-colors hover:bg-muted/70 focus-visible:bg-muted/70"
            onPointerMove={(e) => showAtClient(e.clientX, e.clientY, item)}
            onPointerLeave={hide}
            onFocus={(e) => showAtElement(e.currentTarget, item)}
            onBlur={hide}
          >
            <span className="truncate text-sm @max-md:text-muted-foreground" title={item.label}>
              {item.label}
            </span>
            <div className="flex items-center gap-2 border-l border-input">
              <div
                className="h-5 shrink-0 rounded-r-[4px]"
                style={{ width: `${(item.value / max) * maxBarPct}%`, minWidth: 2, background: "var(--series-1)" }}
              />
              <span className="whitespace-nowrap text-sm font-medium tabular-nums">{item.display}</span>
            </div>
          </li>
        ))}
      </ol>
      {tip && (
        <TooltipBox x={tip.x} y={tip.y} flip={tip.flip}>
          <p className="font-semibold tabular-nums">{tip.data.title}</p>
          <p className="max-w-56 text-xs text-muted-foreground">{tip.data.detail}</p>
        </TooltipBox>
      )}
    </div>
  );
}
