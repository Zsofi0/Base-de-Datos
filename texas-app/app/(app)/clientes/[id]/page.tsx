import { notFound } from "next/navigation";
import { PageHeader } from "@/components/layout/page-header";
import { ClienteForm } from "@/features/clientes/components/cliente-form";
import * as service from "@/features/clientes/service";
import { parseId } from "@/lib/params";

export default async function Page({ params }: PageProps<"/clientes/[id]">) {
  const { id } = await params;
  const cliente = await service.get(parseId(id));
  if (!cliente) notFound();

  return (
    <>
      <PageHeader title="Editar cliente" />
      <ClienteForm cliente={cliente} />
    </>
  );
}
