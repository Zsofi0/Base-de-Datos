import { notFound } from "next/navigation";
import { PageHeader } from "@/components/layout/page-header";
import { EmpleadoForm } from "@/features/empleados/components/empleado-form";
import * as service from "@/features/empleados/service";
import { parseId } from "@/lib/params";

export default async function Page({ params }: PageProps<"/empleados/[id]">) {
  const { id } = await params;
  const empleado = await service.get(parseId(id));
  if (!empleado) notFound();

  return (
    <>
      <PageHeader title="Editar empleado" />
      <EmpleadoForm empleado={empleado} />
    </>
  );
}
