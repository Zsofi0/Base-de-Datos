import { EntityForm } from "@/components/crud/entity-form";
import { GENEROS } from "@/lib/constants";
import { createCliente, updateCliente } from "../actions";
import type { Cliente } from "../service";

export function ClienteForm({ cliente }: { cliente?: Cliente }) {
  return (
    <EntityForm
      fields={[
        { name: "nombre", label: "Nombre", maxLength: 50 },
        { name: "apellido", label: "Apellido", maxLength: 50, required: false },
        { name: "telefono", label: "Teléfono", type: "tel", maxLength: 20 },
        {
          name: "genero",
          label: "Género",
          type: "select",
          required: false,
          emptyLabel: "Sin especificar",
          options: GENEROS.map((g) => ({ value: g, label: g })),
        },
        {
          name: "direccion",
          label: "Dirección",
          maxLength: 150,
          required: false,
          hint: "Solo se registra cuando el cliente pide envío a domicilio.",
        },
      ]}
      defaults={cliente}
      action={cliente ? updateCliente.bind(null, cliente.id) : createCliente}
      submitLabel={cliente ? "Guardar cambios" : "Registrar cliente"}
      cancelHref="/clientes"
    />
  );
}
