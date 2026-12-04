import { PageHeader } from "@/components/layout/page-header";
import { CompraForm } from "@/features/compras/components/compra-form";
import * as productos from "@/features/productos/service";
import * as proveedores from "@/features/proveedores/service";
import { today } from "@/lib/clock";
import { toDateInput } from "@/lib/format";

export default async function Page() {
  const [listaProveedores, listaProductos, hoy] = await Promise.all([proveedores.list(), productos.list(), today()]);

  return (
    <>
      <PageHeader title="Nueva compra" description="Registre lo que le compró a un proveedor y el costo de cada producto." />
      <CompraForm
        proveedores={listaProveedores.map((p) => ({ id: p.id, nombre: p.nombre }))}
        productos={listaProductos.map((p) => ({ id: p.id, nombre: p.nombre }))}
        hoy={toDateInput(hoy)}
      />
    </>
  );
}
