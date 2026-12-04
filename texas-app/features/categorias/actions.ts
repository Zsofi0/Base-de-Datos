"use server";

import { removeRecord, submitForm, type FormState } from "@/lib/forms";
import { categoriaSchema } from "./schema";
import * as categorias from "./service";

const PATH = "/categorias";

export async function createCategoria(_: FormState, formData: FormData) {
  return submitForm(categoriaSchema, formData, categorias.create, PATH);
}

export async function updateCategoria(id: number, _: FormState, formData: FormData) {
  return submitForm(categoriaSchema, formData, (data) => categorias.update(id, data), PATH);
}

export async function deleteCategoria(id: number) {
  return removeRecord(() => categorias.remove(id), PATH);
}
