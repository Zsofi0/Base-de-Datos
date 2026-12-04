"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { HOME, NAV_GROUPS } from "./nav-items";

export function Sidebar() {
  const pathname = usePathname();
  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  const linkClass = (href: string) =>
    cn(
      "flex items-center gap-2.5 rounded-md px-3 py-2 text-sm transition-colors",
      isActive(href)
        ? "bg-sidebar-primary font-medium text-sidebar-primary-foreground"
        : "text-sidebar-foreground/80 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
    );

  return (
    <aside className="flex shrink-0 flex-col bg-sidebar text-sidebar-foreground lg:sticky lg:top-0 lg:h-screen lg:w-60">
      <Link href="/" aria-label="Texas Camba BBQ - Inicio" className="block bg-black">
        <Image
          src="/logo-texas-camba.jpeg"
          alt="Logo de Texas Camba BBQ Restaurante Boutique"
          width={446}
          height={448}
          priority
          className="mx-auto h-auto w-[70%]"
        />
      </Link>

      <nav className="flex-1 space-y-5 overflow-y-auto border-t border-sidebar-border px-3 py-4">
        <Link href={HOME.href} className={linkClass(HOME.href)}>
          <HOME.icon /> {HOME.label}
        </Link>
        {NAV_GROUPS.map((group) => (
          <div key={group.title}>
            <p className="mb-1 px-3 text-xs font-semibold uppercase tracking-wider text-sidebar-foreground/50">
              {group.title}
            </p>
            <div className="space-y-0.5">
              {group.items.map(({ href, label, icon: Icon }) => (
                <Link key={href} href={href} className={linkClass(href)}>
                  <Icon className="size-4" /> {label}
                </Link>
              ))}
            </div>
          </div>
        ))}
      </nav>
    </aside>
  );
}
