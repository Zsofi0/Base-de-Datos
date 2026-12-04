import Link from "next/link";
import { Plus } from "lucide-react";
import { DataTable } from "@/components/crud/data-table";
import { RowActions } from "@/components/crud/row-actions";
import { PageHeader } from "@/components/layout/page-header";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { deleteEmpleado } from "@/features/empleados/actions";
import * as empleados from "@/features/empleados/service";
import { formatDate, fullName } from "@/lib/format";

export default async function Page() {
  const rows = await empleados.list();

  return (
    <>
      <PageHeader
        title="Empleados"
        description="Cada venta la registra un único empleado."
        actions={
          <Link href="/empleados/nuevo" className={buttonVariants()}>
            <Plus /> Nuevo empleado
          </Link>
        }
      />
      <DataTable
        rows={rows}
        columns={[
          { header: "Nombre", cell: (r) => <span className="font-medium">{fullName(r.nombre, r.apellido)}</span> },
          { header: "Cargo", cell: (r) => <Badge variant="secondary">{r.cargo}</Badge> },
          { header: "Documento", cell: (r) => r.documentoidentidad },
          { header: "Teléfono", cell: (r) => r.telefono },
          { header: "Contratación", cell: (r) => formatDate(r.fechacontratacion) },
          {
            header: "Acciones",
            className: "w-28",
            cell: (r) => (
              <RowActions editHref={`/empleados/${r.id}`} label={fullName(r.nombre, r.apellido)} onDelete={deleteEmpleado.bind(null, r.id)} />
            ),
          },
        ]}
      />
    </>
  );
}
