import { PageHeader } from "@/components/layout/page-header";
import { LoteForm } from "@/features/lotes/components/lote-form";

export default function Page() {
  return (
    <>
      <PageHeader title="Nuevo lote" />
      <LoteForm />
    </>
  );
}
