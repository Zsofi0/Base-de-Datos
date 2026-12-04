import { PageHeader } from "@/components/layout/page-header";
import { ProveedorForm } from "@/features/proveedores/components/proveedor-form";

export default function Page() {
  return (
    <>
      <PageHeader title="Nuevo proveedor" />
      <ProveedorForm />
    </>
  );
}
