import { ChartCard, EmptyChart } from "@/components/charts/chart-card";
import { RankedBars } from "@/components/charts/ranked-bars";
import { formatMoney } from "@/lib/format";
import type { VentaEmpleado } from "../service";

export function SalesByEmployeeChart({ data }: { data: VentaEmpleado[] }) {
  return (
    <ChartCard title="Ventas por empleado" subtitle="Monto vendido por quien registró la venta, histórico">
      {data.length === 0 ? (
        <EmptyChart />
      ) : (
        <RankedBars
          maxBarPct={68}
          items={data.map((d) => ({
            key: String(d.id),
            label: d.nombre,
            value: d.monto,
            display: formatMoney(d.monto),
            title: formatMoney(d.monto),
            detail: `${d.nombre} (${d.cargo}) · ${d.ventas} ${d.ventas === 1 ? "venta" : "ventas"}`,
          }))}
        />
      )}
    </ChartCard>
  );
}
