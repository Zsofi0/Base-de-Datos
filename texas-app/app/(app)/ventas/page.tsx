import Link from "next/link";
import { ShoppingCart } from "lucide-react";
import { DataTable } from "@/components/crud/data-table";
import { PageHeader } from "@/components/layout/page-header";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import * as ventas from "@/features/ventas/service";
import { formatDate, formatMoney } from "@/lib/format";

export default async function Page() {
  const rows = await ventas.list();

  return (
    <>
      <PageHeader
        title="Historial de ventas"
        description="Últimas 100 ventas. Las ventas registradas no pueden cancelarse ni modificarse."
        actions={
          <Link href="/vender" className={buttonVariants()}>
            <ShoppingCart /> Nueva venta
          </Link>
        }
      />
      <DataTable
        rows={rows}
        empty="Aún no hay ventas registradas."
        columns={[
          {
            header: "Comprobante",
            cell: (r) => (
              <Link href={`/ventas/${r.id}`} className="font-medium text-primary underline-offset-4 hover:underline">
                N.º {r.id}
              </Link>
            ),
          },
          { header: "Fecha", cell: (r) => formatDate(r.fecha) },
          { header: "Cliente", cell: (r) => r.cliente },
          { header: "Atendió", cell: (r) => r.empleado },
          { header: "Pago", cell: (r) => (r.metodopago ? <Badge variant="secondary">{r.metodopago}</Badge> : "—") },
          { header: "Total", className: "text-right tabular-nums", cell: (r) => formatMoney(r.total) },
        ]}
      />
    </>
  );
}
