import { z } from "zod";
import { dateField, idField } from "@/lib/validation";

/** RN07: fecha de elaboración y de vencimiento (el vencimiento no puede ser anterior). */
export const loteSchema = z
  .object({
    idproducto: idField("un producto"),
    fechaelaboracion: dateField,
    fechavencimiento: dateField,
  })
  .refine((lote) => lote.fechavencimiento >= lote.fechaelaboracion, {
    path: ["fechavencimiento"],
    message: "No puede ser anterior a la fecha de elaboración",
  });

export type LoteInput = z.output<typeof loteSchema>;
