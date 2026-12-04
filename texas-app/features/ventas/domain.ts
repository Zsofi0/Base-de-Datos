import { round2 } from "@/lib/format";

export type ItemVenta = { idproducto: number; cantidad: number };

/** RN10: un mismo producto repetido en la venta se suma en una sola línea. */
export function consolidarItems(items: ItemVenta[]): ItemVenta[] {
  const porProducto = new Map<number, number>();
  for (const { idproducto, cantidad } of items) {
    porProducto.set(idproducto, (porProducto.get(idproducto) ?? 0) + cantidad);
  }
  return [...porProducto].map(([idproducto, cantidad]) => ({ idproducto, cantidad }));
}

/**
 * RN07: solo se vende de lotes sin vencer; se elige el que vence primero (FEFO).
 * Recibe los lotes con `fechavencimiento >= hoy`, ordenados por vencimiento.
 */
export function elegirLote<T extends { fechavencimiento: Date }>(lotes: T[], hoy: Date): T | undefined {
  return lotes.find((lote) => lote.fechavencimiento >= hoy);
}

export const calcularSubtotal = (precio: number, cantidad: number) => round2(precio * cantidad);

export const calcularTotal = (subtotales: number[]) => round2(subtotales.reduce((acc, s) => acc + s, 0));
