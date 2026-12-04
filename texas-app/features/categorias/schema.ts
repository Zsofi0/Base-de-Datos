import { z } from "zod";
import { requiredText } from "@/lib/validation";

export const categoriaSchema = z.object({
  nombrecategoria: requiredText("El nombre", 50),
});

export type CategoriaInput = z.output<typeof categoriaSchema>;
