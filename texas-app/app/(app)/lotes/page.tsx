import Link from "next/link";
import { Plus } from "lucide-react";
import { DataTable } from "@/components/crud/data-table";
import { RowActions } from "@/components/crud/row-actions";
import { PageHeader } from "@/components/layout/page-header";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { estadoLote, type EstadoLote } from "@/features/lotes/domain";
import { deleteLote } from "@/features/lotes/actions";
import * as lotes from "@/features/lotes/service";
import { today } from "@/lib/clock";
import { formatDate } from "@/lib/format";

const ESTADO_VARIANT: Record<EstadoLote, "default" | "secondary" | "destructive"> = {
  Vigente: "secondary",
  "Por vencer": "default",
  Vencido: "destructive",
};

export default async function Page() {
  const [rows, hoy] = await Promise.all([lotes.list(), today()]);

  return (
    <>
      <PageHeader
        title="Lotes"
        description="Control de conservación: cada lote tiene fecha de elaboración y de vencimiento. Los lotes nuevos se crean al registrar una compra."
        actions={
          <Link href="/lotes/nuevo" className={buttonVariants()}>
            <Plus /> Nuevo lote
          </Link>
        }
      />
      <DataTable
        rows={rows}
        columns={[
          { header: "N.º", cell: (r) => r.id },
          { header: "Producto", cell: (r) => <span className="font-medium">{r.producto}</span> },
          { header: "Elaboración", cell: (r) => formatDate(r.fechaelaboracion) },
          { header: "Vencimiento", cell: (r) => formatDate(r.fechavencimiento) },
          {
            header: "Estado",
            cell: (r) => {
              const estado = estadoLote(r.fechavencimiento, hoy);
              return <Badge variant={ESTADO_VARIANT[estado]}>{estado}</Badge>;
            },
          },
          { header: "Proveedor(es)", cell: (r) => (r.proveedores.length ? r.proveedores.join(", ") : "—") },
          {
            header: "Acciones",
            className: "w-28",
            cell: (r) => <RowActions editHref={`/lotes/${r.id}`} label={`Lote ${r.id}`} onDelete={deleteLote.bind(null, r.id)} />,
          },
        ]}
      />
    </>
  );
}
