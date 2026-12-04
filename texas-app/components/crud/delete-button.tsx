"use client";

import { useState, useTransition } from "react";
import { Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { FormState } from "@/lib/forms";

export function DeleteButton({
  action,
  label,
}: {
  action: () => Promise<FormState>;
  /** Nombre del registro, para el mensaje de confirmación. */
  label: string;
}) {
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState<string>();

  function handleClick() {
    if (!window.confirm(`¿Eliminar "${label}"? Esta acción no se puede deshacer.`)) return;
    setError(undefined);
    startTransition(async () => {
      const result = await action();
      if (result?.error) setError(result.error);
    });
  }

  return (
    <span className="inline-flex flex-col items-start gap-1">
      <Button type="button" variant="destructive" size="icon-sm" disabled={pending} onClick={handleClick} aria-label={`Eliminar ${label}`}>
        <Trash2 />
      </Button>
      {error && <span className="max-w-48 text-xs text-destructive">{error}</span>}
    </span>
  );
}
