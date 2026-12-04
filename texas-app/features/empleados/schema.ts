import { z } from "zod";
import { CARGOS, GENEROS } from "@/lib/constants";
import { dateField, enumField, phone, requiredText } from "@/lib/validation";

/** RN19/RN20: nombre completo, teléfono, documento, fecha de contratación y cargo. */
export const empleadoSchema = z.object({
  nombre: requiredText("El nombre", 50),
  apellido: requiredText("El apellido", 50),
  genero: enumField("el género", GENEROS),
  telefono: phone,
  documentoidentidad: requiredText("El documento de identidad", 20),
  fechacontratacion: dateField,
  cargo: enumField("el cargo", CARGOS),
});

export type EmpleadoInput = z.output<typeof empleadoSchema>;
