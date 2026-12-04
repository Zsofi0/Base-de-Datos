import Link from "next/link";
import { Pencil } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import type { FormState } from "@/lib/forms";
import { DeleteButton } from "./delete-button";

export function RowActions({
  editHref,
  label,
  onDelete,
}: {
  editHref: string;
  label: string;
  onDelete: () => Promise<FormState>;
}) {
  return (
    <div className="flex items-start justify-end gap-1.5">
      <Link href={editHref} className={buttonVariants({ variant: "outline", size: "icon-sm" })} aria-label={`Editar ${label}`}>
        <Pencil />
      </Link>
      <DeleteButton action={onDelete} label={label} />
    </div>
  );
}
