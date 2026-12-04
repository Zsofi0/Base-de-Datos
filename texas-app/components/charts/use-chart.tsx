"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";

type Tip<T> = { x: number; y: number; flip: boolean; data: T };

/** Tooltip de gráfico: posición relativa al contenedor, que se voltea cerca del borde derecho. */
export function useChartTooltip<T>() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [tip, setTip] = useState<Tip<T> | null>(null);

  const showAt = useCallback((x: number, y: number, data: T) => {
    const width = containerRef.current?.getBoundingClientRect().width ?? 0;
    setTip({ x, y, flip: x > width * 0.6, data });
  }, []);

  const showAtClient = useCallback(
    (clientX: number, clientY: number, data: T) => {
      const rect = containerRef.current?.getBoundingClientRect();
      if (rect) showAt(clientX - rect.left, clientY - rect.top, data);
    },
    [showAt],
  );

  /** Para foco de teclado: ancla el tooltip al elemento enfocado. */
  const showAtElement = useCallback(
    (element: Element, data: T) => {
      const box = element.getBoundingClientRect();
      showAtClient(box.left + box.width / 2, box.top, data);
    },
    [showAtClient],
  );

  const hide = useCallback(() => setTip(null), []);

  return { containerRef, tip, showAt, showAtClient, showAtElement, hide };
}

export function TooltipBox({ x, y, flip, children }: { x: number; y: number; flip: boolean; children: ReactNode }) {
  return (
    <div
      role="tooltip"
      className="pointer-events-none absolute z-10 min-w-36 rounded-md border bg-card px-3 py-2 text-sm shadow-md"
      style={{ left: x, top: y, transform: `translate(${flip ? "calc(-100% - 12px)" : "12px"}, calc(-100% - 8px))` }}
    >
      {children}
    </div>
  );
}

/** Ancho actual de un elemento (se actualiza al redimensionar). */
export function useElementWidth<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [width, setWidth] = useState(0);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const observer = new ResizeObserver(([entry]) => setWidth(Math.floor(entry.contentRect.width)));
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return [ref, width] as const;
}
