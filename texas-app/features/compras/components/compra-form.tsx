"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import { Plus, Trash2 } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { NativeSelect } from "@/components/ui/native-select";
import { calcularSubtotal, calcularTotal } from "@/features/ventas/domain";
import { formatMoney } from "@/lib/format";
import { registrarCompra } from "../actions";

type Option = { id: number; nombre: string };
type Line = {
  key: number;
  idproducto: string;
  cantidad: string;
  preciocompra: string;
  fechaelaboracion: string;
  fechavencimiento: string;
};

const emptyLine = (key: number): Line => ({
  key,
  idproducto: "",
  cantidad: "1",
  preciocompra: "",
  fechaelaboracion: "",
  fechavencimiento: "",
});

export function CompraForm({
  proveedores,
  productos,
  hoy,
}: {
  proveedores: Option[];
  productos: Option[];
  /** Fecha de hoy (yyyy-mm-dd) calculada en el servidor. */
  hoy: string;
}) {
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState<string>();
  const [idproveedor, setIdproveedor] = useState("");
  const [fechacompra, setFechacompra] = useState(hoy);
  const [lines, setLines] = useState<Line[]>([emptyLine(0)]);
  const [nextKey, setNextKey] = useState(1);

  const update = (key: number, patch: Partial<Line>) =>
    setLines((current) => current.map((l) => (l.key === key ? { ...l, ...patch } : l)));

  const subtotal = (l: Line) => calcularSubtotal(Number(l.preciocompra) || 0, Number(l.cantidad) || 0);
  const total = calcularTotal(lines.map(subtotal));

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    setError(undefined);
    startTransition(async () => {
      const result = await registrarCompra({
        idproveedor: idproveedor ? Number(idproveedor) : null,
        fechacompra,
        items: lines.map((l) => ({
          idproducto: l.idproducto ? Number(l.idproducto) : null,
          cantidad: Number(l.cantidad),
          preciocompra: Number(l.preciocompra),
          fechaelaboracion: l.fechaelaboracion,
          fechavencimiento: l.fechavencimiento,
        })),
      });
      if (result?.error) setError(result.error);
    });
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid max-w-2xl gap-4 rounded-lg border bg-card p-6 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="idproveedor">Proveedor</Label>
          <NativeSelect id="idproveedor" required value={idproveedor} onChange={(e) => setIdproveedor(e.target.value)}>
            <option value="">Seleccione…</option>
            {proveedores.map((p) => (
              <option key={p.id} value={p.id}>
                {p.nombre}
              </option>
            ))}
          </NativeSelect>
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="fechacompra">Fecha de compra</Label>
          <Input id="fechacompra" type="date" required value={fechacompra} onChange={(e) => setFechacompra(e.target.value)} />
        </div>
      </div>

      <div className="space-y-3">
        <h2 className="font-heading text-xl text-primary">Productos adquiridos</h2>
        <p className="text-sm text-muted-foreground">Cada línea crea un lote nuevo con sus fechas de elaboración y vencimiento.</p>

        {lines.map((line, index) => (
          <div key={line.key} className="grid items-end gap-3 rounded-lg border bg-card p-4 md:grid-cols-[2fr_1fr_1fr_1fr_1fr_auto]">
            <div className="space-y-1.5">
              <Label htmlFor={`producto-${line.key}`}>Producto</Label>
              <NativeSelect
                id={`producto-${line.key}`}
                required
                value={line.idproducto}
                onChange={(e) => update(line.key, { idproducto: e.target.value })}
              >
                <option value="">Seleccione…</option>
                {productos.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.nombre}
                  </option>
                ))}
              </NativeSelect>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor={`cantidad-${line.key}`}>Cantidad</Label>
              <Input id={`cantidad-${line.key}`} type="number" min={1} step={1} required value={line.cantidad} onChange={(e) => update(line.key, { cantidad: e.target.value })} />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor={`precio-${line.key}`}>Precio compra (Bs)</Label>
              <Input id={`precio-${line.key}`} type="number" min={0.01} step="0.01" required value={line.preciocompra} onChange={(e) => update(line.key, { preciocompra: e.target.value })} />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor={`elab-${line.key}`}>Elaboración</Label>
              <Input id={`elab-${line.key}`} type="date" required value={line.fechaelaboracion} onChange={(e) => update(line.key, { fechaelaboracion: e.target.value })} />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor={`venc-${line.key}`}>Vencimiento</Label>
              <Input id={`venc-${line.key}`} type="date" required min={line.fechaelaboracion} value={line.fechavencimiento} onChange={(e) => update(line.key, { fechavencimiento: e.target.value })} />
            </div>
            <div className="flex items-center justify-between gap-2 md:flex-col md:items-end">
              <span className="text-sm font-medium tabular-nums">{formatMoney(subtotal(line))}</span>
              <Button
                type="button"
                variant="ghost"
                size="icon-sm"
                aria-label={`Quitar línea ${index + 1}`}
                disabled={lines.length === 1}
                onClick={() => setLines((current) => current.filter((l) => l.key !== line.key))}
              >
                <Trash2 />
              </Button>
            </div>
          </div>
        ))}

        <Button
          type="button"
          variant="outline"
          onClick={() => {
            setLines((current) => [...current, emptyLine(nextKey)]);
            setNextKey(nextKey + 1);
          }}
        >
          <Plus /> Agregar producto
        </Button>
      </div>

      {error && (
        <p role="alert" className="max-w-2xl rounded-md bg-destructive/10 px-3 py-2 text-sm text-destructive">
          {error}
        </p>
      )}

      <div className="flex flex-wrap items-center gap-3 border-t-2 border-primary/30 pt-4">
        <span className="text-sm font-semibold uppercase tracking-wide">Total</span>
        <span className="font-heading text-2xl text-primary tabular-nums">{formatMoney(total)}</span>
        <Button type="submit" size="lg" className="ml-auto" disabled={pending}>
          {pending ? "Guardando…" : "Registrar compra"}
        </Button>
        <Link href="/compras" className={buttonVariants({ variant: "outline", size: "lg" })}>
          Cancelar
        </Link>
      </div>
    </form>
  );
}
