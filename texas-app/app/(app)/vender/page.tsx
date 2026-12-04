import Link from "next/link";
import { PageHeader } from "@/components/layout/page-header";
import * as clientes from "@/features/clientes/service";
import * as empleados from "@/features/empleados/service";
import * as productos from "@/features/productos/service";
import { Pos } from "@/features/ventas/components/pos";
import { today } from "@/lib/clock";
import { fullName } from "@/lib/format";

export default async function Page() {
  const [catalogo, listaClientes, listaEmpleados] = await Promise.all([
    productos.listCatalogo(await today()),
    clientes.list(),
    empleados.list(),
  ]);
  const hayDisponibles = catalogo.some((p) => p.disponible);

  return (
    <>
      <PageHeader title="Nueva venta" description="Agregue productos al carrito, elija cliente y método de pago." />
      {!hayDisponibles && (
        <p className="mb-4 rounded-md border border-secondary bg-secondary/30 px-4 py-3 text-sm">
          Ningún producto tiene un lote vigente (sin vencer), por eso no se puede vender. Registre una{" "}
          <Link href="/compras/nueva" className="font-medium underline">
            nueva compra
          </Link>{" "}
          para crear lotes con fechas válidas.
        </p>
      )}
      <Pos
        productos={catalogo}
        clientes={listaClientes.map((c) => ({
          id: c.id,
          nombre: `${fullName(c.nombre, c.apellido)}${c.telefono ? ` · ${c.telefono}` : ""}`,
          direccion: c.direccion,
        }))}
        empleados={listaEmpleados.map((e) => ({ id: e.id, nombre: fullName(e.nombre, e.apellido), cargo: e.cargo }))}
      />
    </>
  );
}
