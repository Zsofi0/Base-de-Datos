import { PageHeader } from "@/components/layout/page-header";
import { ProductoForm } from "@/features/productos/components/producto-form";

export default function Page() {
  return (
    <>
      <PageHeader title="Nuevo producto" />
      <ProductoForm />
    </>
  );
}
