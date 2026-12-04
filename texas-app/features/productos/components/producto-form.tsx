import { EntityForm } from "@/components/crud/entity-form";
import * as categorias from "@/features/categorias/service";
import { createProducto, updateProducto } from "../actions";
import type { Producto } from "../service";

export async function ProductoForm({ producto }: { producto?: Producto }) {
  const opciones = await categorias.list();

  return (
    <EntityForm
      fields={[
        { name: "nombre", label: "Nombre (único)", maxLength: 100 },
        {
          name: "idcategoria",
          label: "Categoría",
          type: "select",
          options: opciones.map((c) => ({ value: c.id, label: c.nombre })),
        },
        { name: "peso", label: "Peso (kg)", type: "number", step: "0.01" },
        {
          name: "presentacion",
          label: "Presentación",
          maxLength: 20,
          placeholder: "Kilogramo, Paquete, Unidad…",
          hint: "Un mismo producto puede venderse en distintos pesos y presentaciones (RN08).",
        },
        { name: "precioventa", label: "Precio de venta (Bs)", type: "number", step: "0.01" },
      ]}
      defaults={producto}
      action={producto ? updateProducto.bind(null, producto.id) : createProducto}
      submitLabel={producto ? "Guardar cambios" : "Crear producto"}
      cancelHref="/productos"
    />
  );
}
