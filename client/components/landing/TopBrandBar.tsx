export function TopBrandBar() {
  return (
    <header className="relative z-20 border-b border-white/20 px-6 py-5 md:px-10">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="inline-flex h-9 w-9 items-center justify-center border border-[var(--accent-primary)] bg-black font-mono text-sm font-semibold text-[var(--accent-primary)]">
            LL
          </span>
          <p className="text-lg font-semibold uppercase tracking-[0.08em]">
            LineupLabs
          </p>
        </div>
        <p className="text-xs uppercase tracking-[0.14em] text-white/65 md:text-sm">
          Booking Intelligence For Electronic Events
        </p>
      </div>
    </header>
  );
}
