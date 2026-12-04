import Link from "next/link";
import { Plus } from "lucide-react";
import { DataTable } from "@/components/crud/data-table";
import { RowActions } from "@/components/crud/row-actions";
import { PageHeader } from "@/components/layout/page-header";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { deleteProducto } from "@/features/productos/actions";
import * as productos from "@/features/productos/service";
import { formatMoney } from "@/lib/format";

export default async function Page() {
  const rows = await productos.list();

  return (
    <>
      <PageHeader
        title="Productos"
        description="Catálogo de productos con su categoría, peso, presentación y precio."
        actions={
          <Link href="/productos/nuevo" className={buttonVariants()}>
            <Plus /> Nuevo producto
          </Link>
        }
      />
      <DataTable
        rows={rows}
        columns={[
          { header: "Producto", cell: (r) => <span className="font-medium">{r.nombre}</span> },
          { header: "Categoría", cell: (r) => <Badge variant="secondary">{r.categoria}</Badge> },
          { header: "Peso", cell: (r) => `${r.peso} kg` },
          { header: "Presentación", cell: (r) => r.presentacion },
          { header: "Precio", className: "text-right", cell: (r) => formatMoney(r.precioventa) },
          {
            header: "Acciones",
            className: "w-28",
            cell: (r) => <RowActions editHref={`/productos/${r.id}`} label={r.nombre} onDelete={deleteProducto.bind(null, r.id)} />,
          },
        ]}
      />
    </>
  );
}
