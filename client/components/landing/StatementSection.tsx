export function StatementSection() {
  return (
    <section className="relative border-y border-white/20 px-6 py-24 md:px-10">
      <div className="mx-auto max-w-6xl">
        <p className="fade-in text-balance text-3xl font-semibold uppercase leading-tight md:text-6xl">
          The Industry Has Media.
          <br />
          The Industry Has Ticketing.
          <br />
          It Does Not Have{" "}
          <span className="text-[var(--accent-primary)]">
            Actionable Data
            <span className="landing-cursor ml-1 inline-block h-[0.95em] w-[10px] align-[-0.08em]" />
          </span>
          .
        </p>
      </div>
    </section>
  );
}
