import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function ChartCard({
  title,
  subtitle,
  children,
  className,
}: {
  title: string;
  subtitle?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section className={cn("@container rounded-lg border bg-card p-5", className)}>
      <header className="mb-4">
        <h3 className="font-heading text-lg text-primary">{title}</h3>
        {subtitle && <p className="text-sm text-muted-foreground">{subtitle}</p>}
      </header>
      {children}
    </section>
  );
}

export function EmptyChart({ message = "Aún no hay datos para mostrar." }: { message?: string }) {
  return <p className="py-10 text-center text-sm text-muted-foreground">{message}</p>;
}
