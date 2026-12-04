"use server";

import { removeRecord, submitForm, type FormState } from "@/lib/forms";
import { clienteSchema } from "./schema";
import * as clientes from "./service";

const PATH = "/clientes";

export async function createCliente(_: FormState, formData: FormData) {
  return submitForm(clienteSchema, formData, clientes.create, PATH);
}

export async function updateCliente(id: number, _: FormState, formData: FormData) {
  return submitForm(clienteSchema, formData, (data) => clientes.update(id, data), PATH);
}

export async function deleteCliente(id: number) {
  return removeRecord(() => clientes.remove(id), PATH);
}
