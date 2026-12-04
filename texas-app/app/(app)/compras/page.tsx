import Link from "next/link";
import { Plus } from "lucide-react";
import { DataTable } from "@/components/crud/data-table";
import { PageHeader } from "@/components/layout/page-header";
import { buttonVariants } from "@/components/ui/button";
import * as compras from "@/features/compras/service";
import { formatDate, formatMoney } from "@/lib/format";

export default async function Page() {
  const rows = await compras.list();

  return (
    <>
      <PageHeader
        title="Compras a proveedores"
        description="Últimas 100 compras. Se conservan para llevar el control de costos."
        actions={
          <Link href="/compras/nueva" className={buttonVariants()}>
            <Plus /> Nueva compra
          </Link>
        }
      />
      <DataTable
        rows={rows}
        empty="Aún no hay compras registradas."
        columns={[
          {
            header: "Compra",
            cell: (r) => (
              <Link href={`/compras/${r.id}`} className="font-medium text-primary underline-offset-4 hover:underline">
                N.º {r.id}
              </Link>
            ),
          },
          { header: "Fecha", cell: (r) => formatDate(r.fecha) },
          { header: "Proveedor", cell: (r) => r.proveedor },
          { header: "Productos", cell: (r) => r.lineas },
          { header: "Total", className: "text-right tabular-nums", cell: (r) => formatMoney(r.total) },
        ]}
      />
    </>
  );
}
