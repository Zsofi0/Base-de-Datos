import { PageHeader } from "@/components/layout/page-header";
import { ClienteForm } from "@/features/clientes/components/cliente-form";

export default function Page() {
  return (
    <>
      <PageHeader title="Nuevo cliente" />
      <ClienteForm />
    </>
  );
}
