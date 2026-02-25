import { djCards } from "./data";

export function DjGridSection() {
  return (
    <section className="relative mx-auto max-w-7xl px-6 py-20 md:px-10">
      <h2 className="fade-in mb-8 text-3xl font-semibold uppercase leading-[0.95] md:text-5xl">
        The Signal
        <br />
        Behind The Noise
      </h2>
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
        {djCards.map((card) => (
          <article
            key={card.name}
            className="fade-in group relative min-h-[360px] overflow-hidden border border-white/20 bg-black transition hover:border-[var(--accent-primary)] hover:shadow-[0_0_30px_rgba(180,240,0,0.2)]"
          >
            <div
              className="absolute inset-0 bg-cover bg-center grayscale contrast-125 transition duration-300 group-hover:scale-[1.03]"
              style={{ backgroundImage: `url('${card.image}')` }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/35 to-transparent" />
            <div className="landing-grain absolute inset-0 opacity-25" />
            <div className="absolute bottom-0 left-0 right-0 z-10 p-4">
              <p className="text-sm font-semibold uppercase tracking-[0.1em]">
                {card.name}
              </p>
              <p className="mt-2 font-mono text-xs uppercase text-white/70">
                City: {card.city}
              </p>
              <p className="mt-1 font-mono text-sm uppercase text-[var(--accent-primary)] transition group-hover:tracking-[0.08em]">
                Momentum: {card.momentum}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
