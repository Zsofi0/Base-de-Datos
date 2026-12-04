import { PageHeader } from "@/components/layout/page-header";
import { CategoriaForm } from "@/features/categorias/components/categoria-form";

export default function Page() {
  return (
    <>
      <PageHeader title="Nueva categoría" />
      <CategoriaForm />
    </>
  );
}
