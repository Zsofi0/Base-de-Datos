"use server";

import { removeRecord, submitForm, type FormState } from "@/lib/forms";
import { productoSchema } from "./schema";
import * as productos from "./service";

const PATH = "/productos";

export async function createProducto(_: FormState, formData: FormData) {
  return submitForm(productoSchema, formData, productos.create, PATH);
}

export async function updateProducto(id: number, _: FormState, formData: FormData) {
  return submitForm(productoSchema, formData, (data) => productos.update(id, data), PATH);
}

export async function deleteProducto(id: number) {
  return removeRecord(() => productos.remove(id), PATH);
}
