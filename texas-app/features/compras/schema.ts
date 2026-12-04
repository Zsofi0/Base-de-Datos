import { z } from "zod";

const entero = (msg: string) => z.number(msg).int(msg).min(1, msg).max(100_000, msg);
const fecha = z.iso.date("Fecha inválida").transform((v) => new Date(v));

/**
 * RN17/RN18/RN22: una compra a un proveedor con los productos adquiridos,
 * su precio de compra y el lote (fechas de elaboración y vencimiento) que genera cada línea.
 */
export const compraSchema = z.object({
  idproveedor: z.number("Seleccione un proveedor").int().positive("Seleccione un proveedor"),
  fechacompra: fecha,
  items: z
    .array(
      z
        .object({
          idproducto: z.number("Seleccione un producto").int().positive("Seleccione un producto"),
          cantidad: entero("Cantidad inválida"),
          preciocompra: z.number("Precio de compra inválido").positive("El precio de compra debe ser mayor a 0").max(99_999_999),
          fechaelaboracion: fecha,
          fechavencimiento: fecha,
        })
        .refine((i) => i.fechavencimiento >= i.fechaelaboracion, {
          message: "El vencimiento no puede ser anterior a la elaboración",
        }),
    )
    .min(1, "Agregue al menos un producto"),
});

export type CompraInput = z.output<typeof compraSchema>;
