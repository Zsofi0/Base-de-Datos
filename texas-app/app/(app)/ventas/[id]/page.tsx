import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/layout/page-header";
import { PrintButton } from "@/components/layout/print-button";
import { buttonVariants } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableFooter, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import * as ventas from "@/features/ventas/service";
import { formatDate, formatMoney } from "@/lib/format";
import { parseId } from "@/lib/params";

/** RN11: comprobante con los productos vendidos y el importe total. */
export default async function Page({ params }: PageProps<"/ventas/[id]">) {
  const { id } = await params;
  const venta = await ventas.getComprobante(parseId(id));
  if (!venta) notFound();

  return (
    <>
      <PageHeader
        title={`Comprobante N.º ${venta.id}`}
        actions={
          <>
            <PrintButton />
            <Link href="/ventas" className={buttonVariants({ variant: "outline" })}>
              Historial
            </Link>
          </>
        }
      />
      <article className="max-w-3xl space-y-5 rounded-lg border bg-card p-6">
        <dl className="grid gap-3 text-sm sm:grid-cols-2">
          <Info label="Fecha" value={formatDate(venta.fecha)} />
          <Info label="Atendió" value={venta.empleado} />
          <Info label="Cliente" value={venta.cliente?.nombre ?? "Cliente no registrado"} />
          <Info label="Método de pago" value={venta.metodopago ?? "—"} />
          {venta.cliente?.telefono && <Info label="Teléfono" value={venta.cliente.telefono} />}
          {venta.cliente?.direccion && <Info label="Dirección" value={venta.cliente.direccion} />}
        </dl>

        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Producto</TableHead>
              <TableHead>Lote</TableHead>
              <TableHead className="text-right">Cant.</TableHead>
              <TableHead className="text-right">Precio</TableHead>
              <TableHead className="text-right">Subtotal</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {venta.items.map((item) => (
              <TableRow key={item.id}>
                <TableCell className="font-medium">{item.producto}</TableCell>
                <TableCell>{item.lote}</TableCell>
                <TableCell className="text-right">{item.cantidad}</TableCell>
                <TableCell className="text-right tabular-nums">{formatMoney(item.preciounitario)}</TableCell>
                <TableCell className="text-right tabular-nums">{formatMoney(item.subtotal)}</TableCell>
              </TableRow>
            ))}
          </TableBody>
          <TableFooter>
            <TableRow>
              <TableCell colSpan={4} className="text-right font-semibold uppercase">
                Total
              </TableCell>
              <TableCell className="text-right font-heading text-lg text-primary tabular-nums">{formatMoney(venta.total)}</TableCell>
            </TableRow>
          </TableFooter>
        </Table>
      </article>
    </>
  );
}

function Info({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-xs uppercase tracking-wide text-muted-foreground">{label}</dt>
      <dd className="font-medium">{value}</dd>
    </div>
  );
}
