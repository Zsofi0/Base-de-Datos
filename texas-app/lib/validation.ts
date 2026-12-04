import { z } from "zod";

export const requiredText = (label: string, max: number) =>
  z.string().trim().min(1, `${label} es obligatorio`).max(max, `Máximo ${max} caracteres`);

/** Texto opcional: la cadena vacía se guarda como NULL. */
export const optionalText = (max: number) =>
  z
    .string()
    .trim()
    .max(max, `Máximo ${max} caracteres`)
    .transform((value) => value || null);

export const phone = z
  .string()
  .trim()
  .regex(/^[0-9+\-\s()]{6,20}$/, "Teléfono inválido (solo números, +, -, espacios)");

export const dateField = z.iso.date("Fecha inválida").transform((value) => new Date(value));

export const positiveNumber = (label: string) =>
  z.coerce
    .number(`${label} debe ser un número`)
    .positive(`${label} debe ser mayor a 0`)
    .max(99_999_999, `${label} es demasiado grande`);

/** Identificador de una llave foránea elegida en un `<select>`. */
export const idField = (label: string) =>
  z.coerce.number(`Seleccione ${label}`).int().positive(`Seleccione ${label}`);

export const enumField = <const T extends readonly [string, ...string[]]>(label: string, values: T) =>
  z.enum(values, `Seleccione ${label}`);

export const optionalEnum = <const T extends readonly [string, ...string[]]>(values: T) =>
  z.enum(values).or(z.literal("")).transform((value) => value || null);
