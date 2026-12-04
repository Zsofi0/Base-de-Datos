import Link from "next/link";
import { Plus } from "lucide-react";
import { DataTable } from "@/components/crud/data-table";
import { RowActions } from "@/components/crud/row-actions";
import { PageHeader } from "@/components/layout/page-header";
import { buttonVariants } from "@/components/ui/button";
import { deleteCategoria } from "@/features/categorias/actions";
import * as categorias from "@/features/categorias/service";

export default async function Page() {
  const rows = await categorias.list();

  return (
    <>
      <PageHeader
        title="Categorías"
        description="Cada producto pertenece a una sola categoría."
        actions={
          <Link href="/categorias/nuevo" className={buttonVariants()}>
            <Plus /> Nueva categoría
          </Link>
        }
      />
      <DataTable
        rows={rows}
        columns={[
          { header: "Categoría", cell: (r) => <span className="font-medium">{r.nombre}</span> },
          { header: "Productos", cell: (r) => r.productos },
          {
            header: "Acciones",
            className: "w-28",
            cell: (r) => <RowActions editHref={`/categorias/${r.id}`} label={r.nombre} onDelete={deleteCategoria.bind(null, r.id)} />,
          },
        ]}
      />
    </>
  );
}
