import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/layout/page-header";
import { buttonVariants } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableFooter, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import * as compras from "@/features/compras/service";
import { formatDate, formatMoney } from "@/lib/format";
import { parseId } from "@/lib/params";

export default async function Page({ params }: PageProps<"/compras/[id]">) {
  const { id } = await params;
  const compra = await compras.get(parseId(id));
  if (!compra) notFound();

  return (
    <>
      <PageHeader
        title={`Compra N.º ${compra.id}`}
        actions={
          <Link href="/compras" className={buttonVariants({ variant: "outline" })}>
            Volver
          </Link>
        }
      />
      <article className="max-w-4xl space-y-5 rounded-lg border bg-card p-6">
        <p className="text-sm">
          <strong>{compra.proveedor.nombre}</strong> · {compra.proveedor.telefono} · {compra.proveedor.direccion}
          <br />
          <span className="text-muted-foreground">Fecha: {formatDate(compra.fecha)}</span>
        </p>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Producto</TableHead>
              <TableHead>Lote</TableHead>
              <TableHead>Elaboración</TableHead>
              <TableHead>Vencimiento</TableHead>
              <TableHead className="text-right">Cant.</TableHead>
              <TableHead className="text-right">Precio compra</TableHead>
              <TableHead className="text-right">Subtotal</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {compra.items.map((item) => (
              <TableRow key={item.id}>
                <TableCell className="font-medium">{item.producto}</TableCell>
                <TableCell>{item.lote}</TableCell>
                <TableCell>{formatDate(item.fechaelaboracion)}</TableCell>
                <TableCell>{formatDate(item.fechavencimiento)}</TableCell>
                <TableCell className="text-right">{item.cantidad}</TableCell>
                <TableCell className="text-right tabular-nums">{formatMoney(item.preciocompra)}</TableCell>
                <TableCell className="text-right tabular-nums">{formatMoney(item.subtotal)}</TableCell>
              </TableRow>
            ))}
          </TableBody>
          <TableFooter>
            <TableRow>
              <TableCell colSpan={6} className="text-right font-semibold uppercase">
                Total
              </TableCell>
              <TableCell className="text-right font-heading text-lg text-primary tabular-nums">{formatMoney(compra.total)}</TableCell>
            </TableRow>
          </TableFooter>
        </Table>
      </article>
    </>
  );
}
