import Link from "next/link";
import { TriangleAlert } from "lucide-react";
import { cn } from "@/lib/utils";

export type Stat = {
  label: string;
  value: string;
  detail?: string;
  /** Si se indica, la tarjeta es un enlace a la pantalla donde se actúa sobre el dato. */
  href?: string;
  /** Requiere atención: lleva icono y borde de advertencia (nunca solo color). */
  alert?: boolean;
};

export function StatCard({ label, value, detail, href, alert }: Stat) {
  const content = (
    <>
      <p className="flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
        {alert && <TriangleAlert className="size-3 shrink-0 text-[#c4561d]" aria-hidden />}
        {label}
      </p>
      <p className="font-heading text-2xl leading-tight text-primary">{value}</p>
      {detail && <p className="text-xs text-muted-foreground">{detail}</p>}
    </>
  );

  const className = cn(
    "block rounded-lg border-l-4 bg-card px-3 py-2.5 shadow-sm ring-1 ring-border",
    alert ? "border-l-[#ec835a]" : "border-l-secondary",
    href && "transition-colors hover:bg-muted/60 focus-visible:ring-2 focus-visible:ring-ring",
  );

  return href ? (
    <Link href={href} className={className}>
      {content}
    </Link>
  ) : (
    <div className={className}>{content}</div>
  );
}
