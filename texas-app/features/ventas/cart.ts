import { calcularSubtotal, calcularTotal } from "./domain";

export type CartLine = { idproducto: number; nombre: string; precio: number; cantidad: number };

export type CartAction =
  | { type: "add"; item: Omit<CartLine, "cantidad"> }
  | { type: "setQuantity"; idproducto: number; cantidad: number }
  | { type: "remove"; idproducto: number }
  | { type: "clear" };

export const MAX_QUANTITY = 999;

export function cartReducer(lines: CartLine[], action: CartAction): CartLine[] {
  switch (action.type) {
    case "add": {
      const existing = lines.find((l) => l.idproducto === action.item.idproducto);
      if (!existing) return [...lines, { ...action.item, cantidad: 1 }];
      return lines.map((l) =>
        l === existing ? { ...l, cantidad: Math.min(l.cantidad + 1, MAX_QUANTITY) } : l,
      );
    }
    case "setQuantity":
      if (action.cantidad <= 0) return lines.filter((l) => l.idproducto !== action.idproducto);
      return lines.map((l) =>
        l.idproducto === action.idproducto ? { ...l, cantidad: Math.min(action.cantidad, MAX_QUANTITY) } : l,
      );
    case "remove":
      return lines.filter((l) => l.idproducto !== action.idproducto);
    case "clear":
      return [];
  }
}

export const cartTotal = (lines: CartLine[]) =>
  calcularTotal(lines.map((l) => calcularSubtotal(l.precio, l.cantidad)));

export const cartCount = (lines: CartLine[]) => lines.reduce((acc, l) => acc + l.cantidad, 0);
