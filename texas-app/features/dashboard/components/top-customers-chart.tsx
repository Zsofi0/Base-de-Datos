import { ChartCard, EmptyChart } from "@/components/charts/chart-card";
import { RankedBars } from "@/components/charts/ranked-bars";
import { formatMoney } from "@/lib/format";
import type { MejorCliente, VentasPorTipoCliente } from "../service";

const pct = (part: number, total: number) =>
  `${(total > 0 ? (part / total) * 100 : 0).toLocaleString("es-BO", { maximumFractionDigits: 1 })}%`;

export function TopCustomersChart({ clientes, tipos }: { clientes: MejorCliente[]; tipos: VentasPorTipoCliente }) {
  const total = tipos.registrados.monto + tipos.noRegistrados.monto;

  const partes = [
    { nombre: "Registrados", ...tipos.registrados, color: "var(--series-1)" },
    { nombre: "No registrados", ...tipos.noRegistrados, color: "var(--series-other)" },
  ];

  return (
    <ChartCard title="Mejores clientes" subtitle="Los 5 clientes registrados que más compraron, histórico">
      {clientes.length === 0 ? (
        <EmptyChart />
      ) : (
        <RankedBars
          maxBarPct={68}
          items={clientes.map((c) => ({
            key: String(c.id),
            label: c.nombre,
            value: c.monto,
            display: formatMoney(c.monto),
            title: formatMoney(c.monto),
            detail: `${c.nombre} · ${c.ventas} ${c.ventas === 1 ? "compra" : "compras"}`,
          }))}
        />
      )}

      {total > 0 && (
        <div className="mt-5 border-t pt-4">
          <p className="mb-2 text-sm font-medium">Ventas a clientes registrados y no registrados</p>
          {/* Barra segmentada fina, sin texto: las cifras van en la lista de abajo. */}
          <div
            role="img"
            aria-label={partes.map((p) => `${p.nombre}: ${pct(p.monto, total)}, ${formatMoney(p.monto)}`).join(". ")}
            className="flex h-2 gap-0.5 overflow-hidden rounded-full"
          >
            {partes.map((p) => (
              <div key={p.nombre} style={{ width: `${(p.monto / total) * 100}%`, background: p.color }} />
            ))}
          </div>
          <ul className="mt-3 space-y-1 text-sm">
            {partes.map((p) => (
              <li key={p.nombre} className="flex items-center gap-2">
                <span className="size-2.5 rounded-sm" style={{ background: p.color }} />
                <span className="flex-1">{p.nombre}</span>
                <span className="tabular-nums text-muted-foreground">{p.ventas} ventas</span>
                <span className="w-14 text-right tabular-nums">{pct(p.monto, total)}</span>
                <span className="w-28 text-right font-medium tabular-nums">{formatMoney(p.monto)}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </ChartCard>
  );
}
