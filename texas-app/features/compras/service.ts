import { db } from "@/lib/db";
import { calcularSubtotal, calcularTotal } from "@/features/ventas/domain";
import type { CompraInput } from "./schema";

export type CompraResumen = { id: number; fecha: Date; proveedor: string; total: number; lineas: number };

/** Registra la compra y crea un lote por cada producto adquirido (RN22), todo en una transacción. */
export async function registrar(input: CompraInput): Promise<number> {
  const detalles = input.items.map((item) => ({
    cantidad: item.cantidad,
    preciocompra: item.preciocompra,
    subtotal: calcularSubtotal(item.preciocompra, item.cantidad),
    lote: {
      create: {
        idproducto: item.idproducto,
        fechaelaboracion: item.fechaelaboracion,
        fechavencimiento: item.fechavencimiento,
      },
    },
  }));

  const compra = await db.compra.create({
    data: {
      fechacompra: input.fechacompra,
      idproveedor: input.idproveedor,
      total: calcularTotal(detalles.map((d) => d.subtotal)),
      detallecompra: { create: detalles },
    },
  });
  return compra.idcompra;
}

export async function list(limit = 100): Promise<CompraResumen[]> {
  const rows = await db.compra.findMany({
    orderBy: { idcompra: "desc" },
    take: limit,
    include: { proveedor: true, _count: { select: { detallecompra: true } } },
  });
  return rows.map((r) => ({
    id: r.idcompra,
    fecha: r.fechacompra,
    proveedor: r.proveedor.nombrerazonsocial,
    total: r.total.toNumber(),
    lineas: r._count.detallecompra,
  }));
}

export type CompraDetalle = {
  id: number;
  fecha: Date;
  total: number;
  proveedor: { nombre: string; telefono: string; direccion: string };
  items: {
    id: number;
    producto: string;
    lote: number;
    fechaelaboracion: Date;
    fechavencimiento: Date;
    cantidad: number;
    preciocompra: number;
    subtotal: number;
  }[];
};

export async function get(id: number): Promise<CompraDetalle | null> {
  const r = await db.compra.findUnique({
    where: { idcompra: id },
    include: {
      proveedor: true,
      detallecompra: { orderBy: { iddetallecompra: "asc" }, include: { lote: { include: { producto: true } } } },
    },
  });
  if (!r) return null;

  return {
    id: r.idcompra,
    fecha: r.fechacompra,
    total: r.total.toNumber(),
    proveedor: {
      nombre: r.proveedor.nombrerazonsocial,
      telefono: r.proveedor.telefono,
      direccion: r.proveedor.direccion,
    },
    items: r.detallecompra.map((d) => ({
      id: d.iddetallecompra,
      producto: d.lote.producto.nombre,
      lote: d.idlote,
      fechaelaboracion: d.lote.fechaelaboracion,
      fechavencimiento: d.lote.fechavencimiento,
      cantidad: d.cantidad,
      preciocompra: d.preciocompra.toNumber(),
      subtotal: d.subtotal.toNumber(),
    })),
  };
}
