import { featureCards } from "./data";

export function FeaturesSection() {
  return (
    <section id="features" className="relative mx-auto max-w-7xl px-6 py-20 md:px-10">
      <h2 className="fade-in mb-8 text-3xl font-semibold uppercase leading-[0.95] md:text-5xl">
        Core Intelligence
        <br />
        Features
      </h2>
      <div className="grid gap-6 lg:grid-cols-3">
        {featureCards.map((feature) => (
          <article
            key={feature.index}
            className="fade-in group relative overflow-hidden border border-white/20 bg-black p-6"
          >
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(180,240,0,0.16),transparent_58%)] opacity-60 transition group-hover:opacity-90" />
            <div className="landing-grain absolute inset-0 opacity-30" />
            <div className="relative z-10">
              <p className="mb-4 border-t border-[var(--accent-primary)] pt-4 font-mono text-5xl font-semibold leading-none text-[var(--accent-primary)]">
                {feature.index}
              </p>
              <p className="mb-3 text-lg font-semibold uppercase">{feature.title}</p>
              <p className="mb-5 text-sm text-white/78">{feature.description}</p>
              <ul className="space-y-2 text-sm text-white/72">
                {feature.bullets.map((bullet) => (
                  <li key={bullet} className="flex items-start gap-2">
                    <span className="mt-2 h-px w-4 bg-[var(--accent-primary)]" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
