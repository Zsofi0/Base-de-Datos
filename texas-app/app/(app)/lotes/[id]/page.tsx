import { notFound } from "next/navigation";
import { PageHeader } from "@/components/layout/page-header";
import { LoteForm } from "@/features/lotes/components/lote-form";
import * as service from "@/features/lotes/service";
import { parseId } from "@/lib/params";

export default async function Page({ params }: PageProps<"/lotes/[id]">) {
  const { id } = await params;
  const lote = await service.get(parseId(id));
  if (!lote) notFound();

  return (
    <>
      <PageHeader title="Editar lote" />
      <LoteForm lote={lote} />
    </>
  );
}
