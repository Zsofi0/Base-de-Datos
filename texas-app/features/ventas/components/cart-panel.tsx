"use client";

import { useState, useTransition, type ActionDispatch } from "react";
import { Minus, Plus, ShoppingCart, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { NativeSelect } from "@/components/ui/native-select";
import { METODOS_PAGO } from "@/lib/constants";
import { formatMoney } from "@/lib/format";
import { registrarVenta } from "../actions";
import { cartCount, cartTotal, MAX_QUANTITY, type CartAction, type CartLine } from "../cart";
import { calcularSubtotal } from "../domain";

export type ClienteOption = { id: number; nombre: string; direccion: string | null };
export type EmpleadoOption = { id: number; nombre: string; cargo: string };

type Props = {
  lines: CartLine[];
  dispatch: ActionDispatch<[CartAction]>;
  clientes: ClienteOption[];
  empleados: EmpleadoOption[];
};

export function CartPanel({ lines, dispatch, clientes, empleados }: Props) {
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState<string>();

  const [idempleado, setIdempleado] = useState("");
  const [idcliente, setIdcliente] = useState("");
  const [metodopago, setMetodopago] = useState<string>(METODOS_PAGO[0]);
  const [domicilio, setDomicilio] = useState(false);
  const [direccion, setDireccion] = useState("");

  const total = cartTotal(lines);
  const esRegistrado = idcliente !== "";

  function handleClienteChange(value: string) {
    setIdcliente(value);
    const cliente = clientes.find((c) => String(c.id) === value);
    setDireccion(cliente?.direccion ?? "");
    if (!cliente) setDomicilio(false); // RN02: el envío requiere cliente registrado
  }

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    setError(undefined);
    startTransition(async () => {
      const result = await registrarVenta({
        idempleado: idempleado ? Number(idempleado) : null,
        idcliente: esRegistrado ? Number(idcliente) : null,
        metodopago,
        domicilio,
        direccion: domicilio ? direccion : null,
        items: lines.map((l) => ({ idproducto: l.idproducto, cantidad: l.cantidad })),
      });
      if (result?.error) setError(result.error);
    });
  }

  return (
    <aside className="h-fit rounded-lg border-2 border-primary/40 bg-card p-4 lg:sticky lg:top-8">
      <h2 className="mb-3 flex items-center gap-2 font-heading text-xl text-primary">
        <ShoppingCart className="size-5" /> Carrito
        {lines.length > 0 && <span className="text-sm text-muted-foreground">({cartCount(lines)})</span>}
      </h2>

      {lines.length === 0 ? (
        <p className="py-6 text-center text-sm text-muted-foreground">Agregue productos para iniciar la venta.</p>
      ) : (
        <ul className="divide-y">
          {lines.map((line) => (
            <li key={line.idproducto} className="space-y-1.5 py-2.5">
              <div className="flex items-start justify-between gap-2">
                <span className="text-sm font-medium leading-snug">{line.nombre}</span>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon-xs"
                  aria-label={`Quitar ${line.nombre}`}
                  onClick={() => dispatch({ type: "remove", idproducto: line.idproducto })}
                >
                  <Trash2 />
                </Button>
              </div>
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-1">
                  <Button
                    type="button"
                    variant="outline"
                    size="icon-xs"
                    aria-label="Disminuir"
                    onClick={() => dispatch({ type: "setQuantity", idproducto: line.idproducto, cantidad: line.cantidad - 1 })}
                  >
                    <Minus />
                  </Button>
                  <Input
                    type="number"
                    min={1}
                    max={MAX_QUANTITY}
                    value={line.cantidad}
                    aria-label={`Cantidad de ${line.nombre}`}
                    className="h-6 w-14 px-1 text-center"
                    onChange={(e) =>
                      dispatch({ type: "setQuantity", idproducto: line.idproducto, cantidad: Math.floor(Number(e.target.value)) || 1 })
                    }
                  />
                  <Button
                    type="button"
                    variant="outline"
                    size="icon-xs"
                    aria-label="Aumentar"
                    onClick={() => dispatch({ type: "setQuantity", idproducto: line.idproducto, cantidad: line.cantidad + 1 })}
                  >
                    <Plus />
                  </Button>
                </div>
                <span className="text-sm tabular-nums">
                  <span className="text-muted-foreground">{formatMoney(line.precio)} × {line.cantidad} = </span>
                  <strong>{formatMoney(calcularSubtotal(line.precio, line.cantidad))}</strong>
                </span>
              </div>
            </li>
          ))}
        </ul>
      )}

      <div className="mt-3 flex items-baseline justify-between border-t-2 border-primary/30 pt-3">
        <span className="text-sm font-semibold uppercase tracking-wide">Total</span>
        <span className="font-heading text-2xl text-primary tabular-nums">{formatMoney(total)}</span>
      </div>

      <form onSubmit={handleSubmit} className="mt-4 space-y-3">
        <div className="space-y-1.5">
          <Label htmlFor="idempleado">Atendido por</Label>
          <NativeSelect id="idempleado" required value={idempleado} onChange={(e) => setIdempleado(e.target.value)}>
            <option value="">Seleccione empleado…</option>
            {empleados.map((e) => (
              <option key={e.id} value={e.id}>
                {e.nombre} ({e.cargo})
              </option>
            ))}
          </NativeSelect>
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="idcliente">Cliente</Label>
          <NativeSelect id="idcliente" value={idcliente} onChange={(e) => handleClienteChange(e.target.value)}>
            <option value="">Cliente no registrado</option>
            {clientes.map((c) => (
              <option key={c.id} value={c.id}>
                {c.nombre}
              </option>
            ))}
          </NativeSelect>
        </div>

        {esRegistrado && (
          <label className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={domicilio}
              onChange={(e) => setDomicilio(e.target.checked)}
              className="size-4 accent-primary"
            />
            Envío a domicilio
          </label>
        )}
        {domicilio && (
          <div className="space-y-1.5">
            <Label htmlFor="direccion">Dirección de envío</Label>
            <Input
              id="direccion"
              required
              maxLength={150}
              value={direccion}
              onChange={(e) => setDireccion(e.target.value)}
              placeholder="Calle, número, zona"
            />
          </div>
        )}

        <fieldset className="space-y-1.5">
          <legend className="text-sm font-medium">Método de pago</legend>
          <div className="grid grid-cols-3 gap-2">
            {METODOS_PAGO.map((metodo) => (
              <Button
                key={metodo}
                type="button"
                size="sm"
                variant={metodopago === metodo ? "default" : "outline"}
                aria-pressed={metodopago === metodo}
                onClick={() => setMetodopago(metodo)}
              >
                {metodo}
              </Button>
            ))}
          </div>
        </fieldset>

        {error && (
          <p role="alert" className="rounded-md bg-destructive/10 px-3 py-2 text-sm text-destructive">
            {error}
          </p>
        )}

        <div className="flex gap-2">
          <Button type="submit" size="lg" className="flex-1" disabled={pending || lines.length === 0}>
            {pending ? "Registrando…" : `Cobrar ${formatMoney(total)}`}
          </Button>
          {lines.length > 0 && (
            <Button type="button" size="lg" variant="outline" onClick={() => dispatch({ type: "clear" })}>
              Vaciar
            </Button>
          )}
        </div>
        <p className="text-xs text-muted-foreground">Las ventas registradas no pueden cancelarse.</p>
      </form>
    </aside>
  );
}
