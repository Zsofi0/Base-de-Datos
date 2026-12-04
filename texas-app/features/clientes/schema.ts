import { z } from "zod";
import { GENEROS } from "@/lib/constants";
import { optionalEnum, optionalText, phone, requiredText } from "@/lib/validation";

/** RN02: de los clientes registrados se guarda nombre y teléfono; la dirección es solo para envíos. */
export const clienteSchema = z.object({
  nombre: requiredText("El nombre", 50),
  apellido: optionalText(50),
  genero: optionalEnum(GENEROS),
  telefono: phone,
  direccion: optionalText(150),
});

export type ClienteInput = z.output<typeof clienteSchema>;
