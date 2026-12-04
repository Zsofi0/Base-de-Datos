import { z } from "zod";
import { idField, positiveNumber, requiredText } from "@/lib/validation";

/** RN04–RN06: nombre único, categoría única, peso, presentación y precio de venta. */
export const productoSchema = z.object({
  nombre: requiredText("El nombre", 100),
  idcategoria: idField("una categoría"),
  peso: positiveNumber("El peso"),
  presentacion: requiredText("La presentación", 20),
  precioventa: positiveNumber("El precio"),
});

export type ProductoInput = z.output<typeof productoSchema>;
