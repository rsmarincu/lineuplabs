const audiences = [
  "Electronic music promoters",
  "Boutique festivals",
  "Club programming teams",
  "Booking agencies",
];

export function AudienceAndWhyNowSection() {
  return (
    <section className="relative mx-auto grid max-w-6xl gap-6 px-6 pb-16 md:grid-cols-2 md:px-10">
      <article className="fade-in rounded-2xl border border-white/20 bg-white/10 p-6">
        <p className="mb-2 text-xs uppercase tracking-[0.18em] text-white/60">
          Who It&apos;s For
        </p>
        <h2 className="mb-5 text-2xl font-semibold">
          Built for the teams shaping lineups.
        </h2>
        <ul className="space-y-2 text-sm text-white/80">
          {audiences.map((audience) => (
            <li
              key={audience}
              className="rounded-lg border border-white/10 bg-black/40 px-4 py-3"
            >
              {audience}
            </li>
          ))}
        </ul>
      </article>

      <article className="fade-in rounded-2xl border border-white/20 bg-white/10 p-6">
        <p className="mb-2 text-xs uppercase tracking-[0.18em] text-white/60">
          Why Now
        </p>
        <h2 className="mb-5 text-2xl font-semibold">
          The market has grown, but intelligence has not.
        </h2>
        <ul className="space-y-3 text-sm text-white/80">
          <li>Electronic music is increasingly global.</li>
          <li>Booking budgets are tighter than previous cycles.</li>
          <li>Oversaturation risk keeps rising across top cities.</li>
          <li>Promoters need signal, not noise.</li>
        </ul>
        <p className="mt-5 text-sm text-white">
          The industry has media. The industry has ticketing. The industry does
          not have intelligence.
        </p>
      </article>
    </section>
  );
}
