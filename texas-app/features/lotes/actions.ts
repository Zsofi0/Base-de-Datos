"use server";

import { removeRecord, submitForm, type FormState } from "@/lib/forms";
import { loteSchema } from "./schema";
import * as lotes from "./service";

const PATH = "/lotes";

export async function createLote(_: FormState, formData: FormData) {
  return submitForm(loteSchema, formData, lotes.create, PATH);
}

export async function updateLote(id: number, _: FormState, formData: FormData) {
  return submitForm(loteSchema, formData, (data) => lotes.update(id, data), PATH);
}

export async function deleteLote(id: number) {
  return removeRecord(() => lotes.remove(id), PATH);
}
