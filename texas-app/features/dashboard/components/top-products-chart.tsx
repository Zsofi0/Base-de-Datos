import { ChartCard, EmptyChart } from "@/components/charts/chart-card";
import { RankedBars } from "@/components/charts/ranked-bars";
import { formatMoney } from "@/lib/format";
import type { ProductoVendido } from "../service";

export function TopProductsChart({ data }: { data: ProductoVendido[] }) {
  return (
    <ChartCard title="Productos más vendidos" subtitle="Unidades vendidas, histórico">
      {data.length === 0 ? (
        <EmptyChart />
      ) : (
        <RankedBars
          items={data.map((d) => ({
            key: d.nombre,
            label: d.nombre,
            value: d.unidades,
            display: String(d.unidades),
            title: `${d.unidades} unidades`,
            detail: `${d.nombre} · ${d.categoria} · ${formatMoney(d.monto)}`,
          }))}
        />
      )}
    </ChartCard>
  );
}
