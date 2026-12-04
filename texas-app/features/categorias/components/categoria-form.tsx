import { EntityForm } from "@/components/crud/entity-form";
import { createCategoria, updateCategoria } from "../actions";
import type { Categoria } from "../service";

export function CategoriaForm({ categoria }: { categoria?: Pick<Categoria, "id" | "nombre"> }) {
  return (
    <EntityForm
      fields={[{ name: "nombrecategoria", label: "Nombre de la categoría", maxLength: 50, placeholder: "Res, Cerdo, Pollo…" }]}
      defaults={{ nombrecategoria: categoria?.nombre }}
      action={categoria ? updateCategoria.bind(null, categoria.id) : createCategoria}
      submitLabel={categoria ? "Guardar cambios" : "Crear categoría"}
      cancelHref="/categorias"
    />
  );
}
