"use client";

import { useReducer } from "react";
import type { ProductoCatalogo } from "@/features/productos/service";
import { cartReducer } from "../cart";
import { CartPanel, type ClienteOption, type EmpleadoOption } from "./cart-panel";
import { ProductCatalog } from "./product-catalog";

/** Punto de venta: catálogo a la izquierda, carrito y cobro a la derecha. */
export function Pos({
  productos,
  clientes,
  empleados,
}: {
  productos: ProductoCatalogo[];
  clientes: ClienteOption[];
  empleados: EmpleadoOption[];
}) {
  const [lines, dispatch] = useReducer(cartReducer, []);

  return (
    <div className="grid items-start gap-6 lg:grid-cols-[1fr_22rem]">
      <ProductCatalog
        productos={productos}
        onAdd={(p) => dispatch({ type: "add", item: { idproducto: p.id, nombre: p.nombre, precio: p.precioventa } })}
      />
      <CartPanel lines={lines} dispatch={dispatch} clientes={clientes} empleados={empleados} />
    </div>
  );
}
