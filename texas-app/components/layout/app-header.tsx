import Link from "next/link";
import { Flame } from "lucide-react";

/** Encabezado superior de todas las páginas, con la marca alineada a la derecha. */
export function AppHeader() {
  return (
    <header className="mb-6 flex justify-end print:hidden">
      <Link href="/" className="flex items-center gap-2" aria-label="Texas Camba BBQ - Inicio">
        <Flame className="size-7 text-secondary" />
        <span className="font-heading text-lg leading-tight text-primary">
          Texas Camba
          <span className="block text-xs tracking-widest text-muted-foreground">BBQ</span>
        </span>
      </Link>
    </header>
  );
}
