/** Esqueleto mostrado mientras una página carga sus datos (lo usan los `loading.tsx`). */
export default function PageLoading() {
  return (
    <div className="animate-pulse space-y-4" role="status" aria-label="Cargando">
      <div className="h-9 w-64 rounded-md bg-muted" />
      <div className="h-px w-full bg-border" />
      <div className="h-64 rounded-lg bg-muted/70" />
    </div>
  );
}
