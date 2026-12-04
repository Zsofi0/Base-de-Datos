import { PageHeader } from "@/components/layout/page-header";
import { EmpleadoForm } from "@/features/empleados/components/empleado-form";

export default function Page() {
  return (
    <>
      <PageHeader title="Nuevo empleado" />
      <EmpleadoForm />
    </>
  );
}
