import { EntityForm } from "@/components/crud/entity-form";
import { createProveedor, updateProveedor } from "../actions";
import type { Proveedor } from "../service";

export function ProveedorForm({ proveedor }: { proveedor?: Proveedor }) {
  return (
    <EntityForm
      fields={[
        { name: "nombrerazonsocial", label: "Nombre o razón social", maxLength: 100 },
        { name: "telefono", label: "Teléfono", type: "tel", maxLength: 20 },
        { name: "direccion", label: "Dirección", maxLength: 150 },
      ]}
      defaults={{ nombrerazonsocial: proveedor?.nombre, telefono: proveedor?.telefono, direccion: proveedor?.direccion }}
      action={proveedor ? updateProveedor.bind(null, proveedor.id) : createProveedor}
      submitLabel={proveedor ? "Guardar cambios" : "Registrar proveedor"}
      cancelHref="/proveedores"
    />
  );
}
