import { notFound } from "next/navigation";
import { PageHeader } from "@/components/layout/page-header";
import { ProveedorForm } from "@/features/proveedores/components/proveedor-form";
import * as service from "@/features/proveedores/service";
import { parseId } from "@/lib/params";

export default async function Page({ params }: PageProps<"/proveedores/[id]">) {
  const { id } = await params;
  const proveedor = await service.get(parseId(id));
  if (!proveedor) notFound();

  return (
    <>
      <PageHeader title="Editar proveedor" />
      <ProveedorForm proveedor={proveedor} />
    </>
  );
}
