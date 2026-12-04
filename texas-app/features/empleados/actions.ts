"use server";

import { removeRecord, submitForm, type FormState } from "@/lib/forms";
import { empleadoSchema } from "./schema";
import * as empleados from "./service";

const PATH = "/empleados";

export async function createEmpleado(_: FormState, formData: FormData) {
  return submitForm(empleadoSchema, formData, empleados.create, PATH);
}

export async function updateEmpleado(id: number, _: FormState, formData: FormData) {
  return submitForm(empleadoSchema, formData, (data) => empleados.update(id, data), PATH);
}

export async function deleteEmpleado(id: number) {
  return removeRecord(() => empleados.remove(id), PATH);
}
