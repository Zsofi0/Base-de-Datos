import { notFound } from "next/navigation";
import { PageHeader } from "@/components/layout/page-header";
import { CategoriaForm } from "@/features/categorias/components/categoria-form";
import * as service from "@/features/categorias/service";
import { parseId } from "@/lib/params";

export default async function Page({ params }: PageProps<"/categorias/[id]">) {
  const { id } = await params;
  const categoria = await service.get(parseId(id));
  if (!categoria) notFound();

  return (
    <>
      <PageHeader title="Editar categoría" />
      <CategoriaForm categoria={categoria} />
    </>
  );
}
