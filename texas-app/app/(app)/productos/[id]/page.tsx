import { notFound } from "next/navigation";
import { PageHeader } from "@/components/layout/page-header";
import { ProductoForm } from "@/features/productos/components/producto-form";
import * as service from "@/features/productos/service";
import { parseId } from "@/lib/params";

export default async function Page({ params }: PageProps<"/productos/[id]">) {
  const { id } = await params;
  const producto = await service.get(parseId(id));
  if (!producto) notFound();

  return (
    <>
      <PageHeader title="Editar producto" />
      <ProductoForm producto={producto} />
    </>
  );
}
