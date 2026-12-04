import { z } from "zod";
import { METODOS_PAGO } from "@/lib/constants";

/** Datos que envía el punto de venta. Los precios NO se reciben: el servidor los toma del producto. */
export const ventaSchema = z
  .object({
    idempleado: z.number("Seleccione el empleado que registra la venta").int().positive("Seleccione el empleado que registra la venta"),
    /** RN01: `null` = cliente no registrado. */
    idcliente: z.number().int().positive().nullable(),
    metodopago: z.enum(METODOS_PAGO, "Seleccione el método de pago"),
    domicilio: z.boolean(),
    direccion: z.string().trim().max(150, "Máximo 150 caracteres").nullable(),
    items: z
      .array(
        z.object({
          idproducto: z.number().int().positive(),
          cantidad: z.number("Cantidad inválida").int("Cantidad inválida").min(1, "Cantidad inválida").max(999, "Cantidad demasiado grande"),
        }),
      )
      .min(1, "El carrito está vacío"),
  })
  .superRefine((venta, ctx) => {
    // RN02: la dirección solo se registra en pedidos a domicilio de clientes registrados.
    if (!venta.domicilio) return;
    if (venta.idcliente === null) {
      ctx.addIssue({ code: "custom", message: "El envío a domicilio requiere un cliente registrado" });
    } else if (!venta.direccion) {
      ctx.addIssue({ code: "custom", message: "Ingrese la dirección de envío" });
    }
  });

export type VentaInput = z.output<typeof ventaSchema>;
