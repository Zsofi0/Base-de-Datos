import { Suspense } from "react";
import { AppHeader } from "@/components/layout/app-header";
import { Sidebar } from "@/components/layout/sidebar";

export default function AppLayout({ children }: LayoutProps<"/">) {
  return (
    <div className="flex min-h-screen flex-col lg:flex-row">
      <Suspense fallback={<aside className="shrink-0 bg-sidebar lg:h-screen lg:w-60" />}>
        <Sidebar />
      </Suspense>
      <main className="min-w-0 flex-1 p-4 lg:p-8">
        <AppHeader />
        {children}
      </main>
    </div>
  );
}
