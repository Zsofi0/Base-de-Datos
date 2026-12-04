import { EntityForm } from "@/components/crud/entity-form";
import { CARGOS, GENEROS } from "@/lib/constants";
import { toDateInput } from "@/lib/format";
import { createEmpleado, updateEmpleado } from "../actions";
import type { Empleado } from "../service";

export function EmpleadoForm({ empleado }: { empleado?: Empleado }) {
  return (
    <EntityForm
      fields={[
        { name: "nombre", label: "Nombre", maxLength: 50 },
        { name: "apellido", label: "Apellido", maxLength: 50 },
        { name: "genero", label: "Género", type: "select", options: GENEROS.map((g) => ({ value: g, label: g })) },
        { name: "telefono", label: "Teléfono", type: "tel", maxLength: 20 },
        { name: "documentoidentidad", label: "Documento de identidad", maxLength: 20 },
        { name: "fechacontratacion", label: "Fecha de contratación", type: "date" },
        { name: "cargo", label: "Cargo", type: "select", options: CARGOS.map((c) => ({ value: c, label: c })) },
      ]}
      defaults={empleado && { ...empleado, fechacontratacion: toDateInput(empleado.fechacontratacion) }}
      action={empleado ? updateEmpleado.bind(null, empleado.id) : createEmpleado}
      submitLabel={empleado ? "Guardar cambios" : "Registrar empleado"}
      cancelHref="/empleados"
    />
  );
}
