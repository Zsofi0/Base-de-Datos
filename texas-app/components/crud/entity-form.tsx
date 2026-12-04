"use client";

import Link from "next/link";
import { useActionState } from "react";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { NativeSelect } from "@/components/ui/native-select";
import type { FormState } from "@/lib/forms";

export type FieldDef = {
  name: string;
  label: string;
  type?: "text" | "tel" | "number" | "date" | "select";
  options?: { value: string | number; label: string }[];
  placeholder?: string;
  hint?: string;
  step?: string;
  maxLength?: number;
  required?: boolean;
  /** Texto de la opción vacía de un select opcional. */
  emptyLabel?: string;
};

type Props = {
  fields: FieldDef[];
  defaults?: Record<string, string | number | null | undefined>;
  action: (state: FormState, formData: FormData) => Promise<FormState>;
  submitLabel: string;
  cancelHref: string;
};

export function EntityForm({ fields, defaults = {}, action, submitLabel, cancelHref }: Props) {
  const [state, formAction, pending] = useActionState(action, null);

  const valueOf = (name: string) => state?.values?.[name] ?? defaults[name] ?? "";

  return (
    <form action={formAction} className="max-w-2xl space-y-5 rounded-lg border bg-card p-6">
      {state?.error && (
        <p role="alert" className="rounded-md bg-destructive/10 px-3 py-2 text-sm text-destructive">
          {state.error}
        </p>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        {fields.map((field) => {
          const error = state?.fieldErrors?.[field.name];
          const common = {
            id: field.name,
            name: field.name,
            required: field.required ?? true,
            "aria-invalid": error ? true : undefined,
            defaultValue: valueOf(field.name),
          };
          return (
            <div key={field.name} className="space-y-1.5">
              <Label htmlFor={field.name}>
                {field.label}
                {(field.required ?? true) && <span className="text-destructive"> *</span>}
              </Label>
              {field.type === "select" ? (
                <NativeSelect {...common}>
                  <option value="">{field.emptyLabel ?? "Seleccione…"}</option>
                  {field.options?.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </NativeSelect>
              ) : (
                <Input
                  {...common}
                  type={field.type ?? "text"}
                  step={field.step}
                  maxLength={field.maxLength}
                  placeholder={field.placeholder}
                />
              )}
              {field.hint && !error && <p className="text-xs text-muted-foreground">{field.hint}</p>}
              {error && <p className="text-xs text-destructive">{error}</p>}
            </div>
          );
        })}
      </div>

      <div className="flex gap-2 pt-2">
        <Button type="submit" disabled={pending}>
          {pending ? "Guardando…" : submitLabel}
        </Button>
        <Link href={cancelHref} className={buttonVariants({ variant: "outline" })}>
          Cancelar
        </Link>
      </div>
    </form>
  );
}
