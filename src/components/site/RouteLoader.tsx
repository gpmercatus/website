/** Branded lightweight loader shown while a lazy route chunk downloads. */
export function RouteLoader() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center" role="status" aria-label="Loading page">
      <div className="relative h-14 w-14">
        <div className="absolute inset-0 rounded-full border-2 border-border" aria-hidden />
        <div className="absolute inset-0 animate-spin rounded-full border-2 border-transparent border-t-primary" aria-hidden />
        <span className="absolute inset-0 flex items-center justify-center font-display text-[11px] font-extrabold tracking-wide">
          GP
        </span>
      </div>
    </div>
  );
}
