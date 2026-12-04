import Link from "next/link";
import { Plus } from "lucide-react";
import { DataTable } from "@/components/crud/data-table";
import { RowActions } from "@/components/crud/row-actions";
import { PageHeader } from "@/components/layout/page-header";
import { buttonVariants } from "@/components/ui/button";
import { deleteProveedor } from "@/features/proveedores/actions";
import * as proveedores from "@/features/proveedores/service";

export default async function Page() {
  const rows = await proveedores.list();

  return (
    <>
      <PageHeader
        title="Proveedores"
        description="Quienes nos suministran los productos."
        actions={
          <Link href="/proveedores/nuevo" className={buttonVariants()}>
            <Plus /> Nuevo proveedor
          </Link>
        }
      />
      <DataTable
        rows={rows}
        columns={[
          { header: "Proveedor", cell: (r) => <span className="font-medium">{r.nombre}</span> },
          { header: "Teléfono", cell: (r) => r.telefono },
          { header: "Dirección", cell: (r) => r.direccion },
          {
            header: "Acciones",
            className: "w-28",
            cell: (r) => <RowActions editHref={`/proveedores/${r.id}`} label={r.nombre} onDelete={deleteProveedor.bind(null, r.id)} />,
          },
        ]}
      />
    </>
  );
}
