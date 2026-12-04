import Link from "next/link";
import { ShoppingCart, Truck } from "lucide-react";
import { DataTable } from "@/components/crud/data-table";
import { PageHeader } from "@/components/layout/page-header";
import { buttonVariants } from "@/components/ui/button";
import { CategoryPie } from "@/features/dashboard/components/category-pie";
import { PurchasesVsSalesChart } from "@/features/dashboard/components/purchases-vs-sales-chart";
import { SalesByEmployeeChart } from "@/features/dashboard/components/sales-by-employee-chart";
import { StatCard, type Stat } from "@/features/dashboard/components/stat-card";
import { SalesLineChart } from "@/features/dashboard/components/sales-line-chart";
import { TopCustomersChart } from "@/features/dashboard/components/top-customers-chart";
import { TopProductsChart } from "@/features/dashboard/components/top-products-chart";
import * as dashboard from "@/features/dashboard/service";
import { formatDate, formatMoney } from "@/lib/format";

export default async function Page() {
  const [resumen, estadisticas] = await Promise.all([dashboard.getResumen(), dashboard.getEstadisticas()]);

  const { ventasMes } = resumen;
  const plural = (n: number, uno: string, varios: string) => `${n} ${n === 1 ? uno : varios}`;
  const variacion =
    ventasMes.variacion === null
      ? ""
      : ` · ${ventasMes.variacion >= 0 ? "▲" : "▼"} ${Math.abs(ventasMes.variacion).toLocaleString("es-BO", { maximumFractionDigits: 0 })}% vs mes ant.`;

  const stats: Stat[] = [
    { label: "Ventas de hoy", value: String(resumen.ventasHoy.cantidad), detail: formatMoney(resumen.ventasHoy.total), href: "/ventas" },
    {
      label: "Ventas del mes",
      value: formatMoney(ventasMes.total),
      detail: `${plural(ventasMes.cantidad, "venta", "ventas")}${variacion}`,
      href: "/ventas",
    },
    {
      label: "Clientes registrados",
      value: String(resumen.clientes.total),
      detail: `${resumen.clientes.conCompras} han comprado`,
      href: "/clientes",
    },
    { label: "Productos en catálogo", value: String(resumen.productos), href: "/productos" },
    {
      label: "Productos sin lote vigente",
      value: String(resumen.productosSinLote),
      detail: resumen.productosSinLote > 0 ? "No se pueden vender. Registre una compra." : "Todos se pueden vender",
      href: "/compras/nueva",
      alert: resumen.productosSinLote > 0,
    },
    { label: "Lotes vigentes", value: String(resumen.lotesVigentes), href: "/lotes" },
    {
      label: "Lotes por vencer",
      value: String(resumen.lotesPorVencer),
      detail: "Vencen en los próximos 7 días",
      href: "/lotes",
      alert: resumen.lotesPorVencer > 0,
    },
  ];

  return (
    <>
      <PageHeader
        title="Dashboard / Panel de Control"
        description="Resumen del día."
        actions={
          <>
            <Link href="/vender" className={buttonVariants({ size: "lg" })}>
              <ShoppingCart /> Nueva venta
            </Link>
            <Link href="/compras/nueva" className={buttonVariants({ variant: "outline", size: "lg" })}>
              <Truck /> Nueva compra
            </Link>
          </>
        }
      />

      <h2 className="mb-3 font-heading text-xl text-primary">Estadísticas</h2>
      <div className="mb-8 grid items-start gap-4 xl:grid-cols-[1fr_13rem]">
        {/* Resumen compacto: en fila en pantallas chicas, en columna a la derecha en pantallas anchas. */}
        <aside className="order-first grid gap-3 sm:grid-cols-3 xl:order-last xl:grid-cols-1">
          {stats.map((stat) => (
            <StatCard key={stat.label} {...stat} />
          ))}
        </aside>

        <div className="grid gap-4 xl:grid-cols-2">
          <SalesLineChart data={estadisticas.ultimoMes} />
          <PurchasesVsSalesChart data={estadisticas.mensual} />
          <CategoryPie data={estadisticas.porCategoria} />
          <TopProductsChart data={estadisticas.masVendidos} />
          <SalesByEmployeeChart data={estadisticas.porEmpleado} />
          <TopCustomersChart clientes={estadisticas.clientes} tipos={estadisticas.tiposCliente} />
        </div>
      </div>

      <h2 className="mb-3 font-heading text-xl text-primary">Últimas ventas</h2>
      <DataTable
        rows={resumen.ultimas}
        empty="Aún no hay ventas registradas."
        columns={[
          {
            header: "Comprobante",
            cell: (r) => (
              <Link href={`/ventas/${r.id}`} className="font-medium text-primary underline-offset-4 hover:underline">
                N.º {r.id}
              </Link>
            ),
          },
          { header: "Fecha", cell: (r) => formatDate(r.fecha) },
          { header: "Cliente", cell: (r) => r.cliente },
          { header: "Total", className: "text-right tabular-nums", cell: (r) => formatMoney(r.total) },
        ]}
      />
    </>
  );
}
