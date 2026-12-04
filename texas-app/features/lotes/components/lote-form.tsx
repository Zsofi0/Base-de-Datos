import { EntityForm } from "@/components/crud/entity-form";
import * as productos from "@/features/productos/service";
import { toDateInput } from "@/lib/format";
import { createLote, updateLote } from "../actions";
import type { Lote } from "../service";

export async function LoteForm({ lote }: { lote?: Lote }) {
  const opciones = await productos.list();

  return (
    <EntityForm
      fields={[
        {
          name: "idproducto",
          label: "Producto",
          type: "select",
          options: opciones.map((p) => ({ value: p.id, label: p.nombre })),
        },
        { name: "fechaelaboracion", label: "Fecha de elaboración", type: "date" },
        { name: "fechavencimiento", label: "Fecha de vencimiento", type: "date" },
      ]}
      defaults={
        lote && {
          idproducto: lote.idproducto,
          fechaelaboracion: toDateInput(lote.fechaelaboracion),
          fechavencimiento: toDateInput(lote.fechavencimiento),
        }
      }
      action={lote ? updateLote.bind(null, lote.id) : createLote}
      submitLabel={lote ? "Guardar cambios" : "Crear lote"}
      cancelHref="/lotes"
    />
  );
}
