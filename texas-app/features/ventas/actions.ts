"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { describeError, type FormState } from "@/lib/forms";
import { ventaSchema } from "./schema";
import * as ventas from "./service";

/** Controlador del punto de venta: valida la entrada y delega en el servicio. */
export async function registrarVenta(input: unknown): Promise<FormState> {
  const parsed = ventaSchema.safeParse(input);
  if (!parsed.success) return { error: parsed.error.issues[0].message };

  let idventa: number;
  try {
    idventa = await ventas.registrar(parsed.data);
  } catch (error) {
    return { error: describeError(error) };
  }

  revalidatePath("/ventas");
  revalidatePath("/");
  redirect(`/ventas/${idventa}`);
}
