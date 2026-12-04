"use client";

import { useMemo, useState } from "react";
import { Plus, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { ProductoCatalogo } from "@/features/productos/service";
import { formatMoney } from "@/lib/format";
import { cn } from "@/lib/utils";

export function ProductCatalog({
  productos,
  onAdd,
}: {
  productos: ProductoCatalogo[];
  onAdd: (producto: ProductoCatalogo) => void;
}) {
  const [categoria, setCategoria] = useState<string>("");
  const [busqueda, setBusqueda] = useState("");

  const categorias = useMemo(() => [...new Set(productos.map((p) => p.categoria))], [productos]);
  const visibles = productos.filter(
    (p) =>
      (!categoria || p.categoria === categoria) &&
      p.nombre.toLowerCase().includes(busqueda.trim().toLowerCase()),
  );

  return (
    <section className="space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        {["", ...categorias].map((c) => (
          <Button
            key={c || "todas"}
            type="button"
            size="sm"
            variant={categoria === c ? "default" : "outline"}
            onClick={() => setCategoria(c)}
          >
            {c || "Todas"}
          </Button>
        ))}
        <div className="relative ml-auto w-full sm:w-56">
          <Search className="absolute left-2.5 top-2.5 size-4 text-muted-foreground" />
          <Input
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
            placeholder="Buscar producto…"
            className="pl-8"
            aria-label="Buscar producto"
          />
        </div>
      </div>

      {visibles.length === 0 ? (
        <p className="py-8 text-center text-sm text-muted-foreground">No hay productos que coincidan.</p>
      ) : (
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {visibles.map((p) => (
            <article
              key={p.id}
              className={cn("flex flex-col justify-between gap-3 rounded-lg border bg-card p-4", !p.disponible && "opacity-60")}
            >
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">{p.categoria}</p>
                <h3 className="mt-0.5 font-medium leading-snug">{p.nombre}</h3>
                <p className="text-sm text-muted-foreground">
                  {p.peso} kg · {p.presentacion}
                </p>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-heading text-lg text-primary">{formatMoney(p.precioventa)}</span>
                <Button type="button" size="sm" disabled={!p.disponible} onClick={() => onAdd(p)}>
                  {p.disponible ? (
                    <>
                      <Plus /> Agregar
                    </>
                  ) : (
                    "Sin lote vigente"
                  )}
                </Button>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
