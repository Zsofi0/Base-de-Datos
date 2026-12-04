import { z } from "zod";
import { phone, requiredText } from "@/lib/validation";

/** RN15: nombre, teléfono y dirección del proveedor. */
export const proveedorSchema = z.object({
  nombrerazonsocial: requiredText("El nombre", 100),
  telefono: phone,
  direccion: requiredText("La dirección", 150),
});

export type ProveedorInput = z.output<typeof proveedorSchema>;
