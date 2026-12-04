"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { describeError, type FormState } from "@/lib/forms";
import { compraSchema } from "./schema";
import * as compras from "./service";

export async function registrarCompra(input: unknown): Promise<FormState> {
  const parsed = compraSchema.safeParse(input);
  if (!parsed.success) return { error: parsed.error.issues[0].message };

  let idcompra: number;
  try {
    idcompra = await compras.registrar(parsed.data);
  } catch (error) {
    return { error: describeError(error) };
  }

  revalidatePath("/compras");
  revalidatePath("/lotes");
  redirect(`/compras/${idcompra}`);
}
