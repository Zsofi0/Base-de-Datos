"use server";

import { removeRecord, submitForm, type FormState } from "@/lib/forms";
import { proveedorSchema } from "./schema";
import * as proveedores from "./service";

const PATH = "/proveedores";

export async function createProveedor(_: FormState, formData: FormData) {
  return submitForm(proveedorSchema, formData, proveedores.create, PATH);
}

export async function updateProveedor(id: number, _: FormState, formData: FormData) {
  return submitForm(proveedorSchema, formData, (data) => proveedores.update(id, data), PATH);
}

export async function deleteProveedor(id: number) {
  return removeRecord(() => proveedores.remove(id), PATH);
}
