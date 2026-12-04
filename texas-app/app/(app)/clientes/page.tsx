import Link from "next/link";
import { Plus } from "lucide-react";
import { DataTable } from "@/components/crud/data-table";
import { RowActions } from "@/components/crud/row-actions";
import { PageHeader } from "@/components/layout/page-header";
import { buttonVariants } from "@/components/ui/button";
import { deleteCliente } from "@/features/clientes/actions";
import * as clientes from "@/features/clientes/service";
import { fullName } from "@/lib/format";

export default async function Page() {
  const rows = await clientes.list();

  return (
    <>
      <PageHeader
        title="Clientes"
        description="Clientes registrados. Las ventas también pueden hacerse a clientes no registrados."
        actions={
          <Link href="/clientes/nuevo" className={buttonVariants()}>
            <Plus /> Nuevo cliente
          </Link>
        }
      />
      <DataTable
        rows={rows}
        columns={[
          { header: "Nombre", cell: (r) => <span className="font-medium">{fullName(r.nombre, r.apellido)}</span> },
          { header: "Teléfono", cell: (r) => r.telefono ?? "—" },
          { header: "Género", cell: (r) => r.genero ?? "—" },
          { header: "Dirección", cell: (r) => r.direccion ?? "—" },
          {
            header: "Acciones",
            className: "w-28",
            cell: (r) => (
              <RowActions editHref={`/clientes/${r.id}`} label={fullName(r.nombre, r.apellido)} onDelete={deleteCliente.bind(null, r.id)} />
            ),
          },
        ]}
      />
    </>
  );
}
