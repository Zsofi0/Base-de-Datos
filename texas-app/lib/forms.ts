import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { Prisma } from "@/app/generated/prisma/client";
import { DomainError } from "./errors";

/** Resultado de una acción de formulario. `null` = aún sin enviar / éxito sin mensaje. */
export type FormState = {
  error?: string;
  fieldErrors?: Record<string, string>;
  /** Valores enviados, para no perder lo escrito cuando hay errores. */
  values?: Record<string, string>;
} | null;

const RELATED_DATA_MESSAGE = "No se pudo completar: el registro está relacionado con otros datos.";

export function describeError(error: unknown): string {
  if (error instanceof DomainError) return error.message;
  // Las FK con ON DELETE RESTRICT fallan con SQLSTATE 23001, que Prisma no clasifica (P2003 es solo 23503).
  if (error instanceof Prisma.PrismaClientUnknownRequestError && error.message.includes('"23001"')) {
    return RELATED_DATA_MESSAGE;
  }
  if (error instanceof Prisma.PrismaClientKnownRequestError) {
    if (error.code === "P2002") {
      const target = error.meta?.target;
      const fields = Array.isArray(target) ? target.join(", ") : "valor";
      return `Ya existe un registro con el mismo ${fields}.`;
    }
    if (error.code === "P2003") return RELATED_DATA_MESSAGE;
    if (error.code === "P2025") return "El registro ya no existe.";
  }
  console.error(error);
  return "Ocurrió un error inesperado. Intente nuevamente.";
}

function readValues(formData: FormData): Record<string, string> {
  const values: Record<string, string> = {};
  for (const [key, value] of formData.entries()) {
    if (typeof value === "string") values[key] = value;
  }
  return values;
}

/**
 * Valida el formulario con `schema`, ejecuta `handler` (lógica de negocio) y,
 * si todo sale bien, revalida y redirige a `redirectTo`.
 */
export async function submitForm<S extends z.ZodType>(
  schema: S,
  formData: FormData,
  handler: (data: z.output<S>) => Promise<unknown>,
  redirectTo: string,
): Promise<FormState> {
  const values = readValues(formData);
  const parsed = schema.safeParse(values);

  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? "");
      if (key && !fieldErrors[key]) fieldErrors[key] = issue.message;
    }
    return { error: "Revise los campos marcados.", fieldErrors, values };
  }

  try {
    await handler(parsed.data);
  } catch (error) {
    return { error: describeError(error), values };
  }

  revalidatePath(redirectTo);
  redirect(redirectTo);
}

/** Ejecuta un borrado y devuelve un mensaje de error legible si falla. */
export async function removeRecord(handler: () => Promise<unknown>, path: string): Promise<FormState> {
  try {
    await handler();
  } catch (error) {
    return { error: describeError(error) };
  }
  revalidatePath(path);
  return null;
}
