type HeroSectionProps = {
  onRequestEarlyAccess: () => void;
};

export function HeroSection({ onRequestEarlyAccess }: HeroSectionProps) {
  return (
    <section className="relative mx-auto grid max-w-7xl gap-10 px-6 pb-18 pt-24 md:grid-cols-2 md:px-10 md:pt-30">
      <div className="fade-in relative z-10">
        <p className="mb-7 inline-block border border-[var(--accent-primary)] px-3 py-1 text-xs font-medium tracking-[0.22em] text-[var(--accent-primary)]">
          LIVE EVENT SIGNAL
        </p>
        <h1 className="text-balance text-4xl font-semibold uppercase leading-[0.95] md:text-6xl">
          <span className="text-[var(--accent-primary)]">Data Intelligence</span>
          <br />
          For Electronic Events
        </h1>
        <p className="mt-7 max-w-xl text-pretty text-lg text-white/78 md:text-xl">
          City-level DJ momentum and booking intelligence for serious promoters.
        </p>
        <div className="mt-10 flex flex-col gap-4 sm:flex-row">
          <button
            type="button"
            onClick={onRequestEarlyAccess}
            className="border border-[var(--accent-primary)] bg-[var(--accent-primary)] px-7 py-3 text-center text-sm font-semibold uppercase tracking-[0.1em] text-black transition hover:brightness-110"
          >
            Request Early Access
          </button>
          <a
            href="#features"
            className="border border-[var(--accent-primary)] px-7 py-3 text-center text-sm font-semibold uppercase tracking-[0.1em] text-[var(--accent-primary)] transition hover:bg-[var(--accent-primary)] hover:text-black"
          >
            See Intelligence Stack
          </a>
        </div>
      </div>

      <div className="fade-in relative min-h-[360px] border border-white/20 md:min-h-[540px]">
        <div
          className="absolute inset-0 bg-cover bg-center grayscale contrast-125"
          style={{
            backgroundImage:
              "url('https://avnavion.com/admin/uploads/files/gft07lpj4azyi6_.jpg')",
          }}
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(0,0,0,0.72)_0%,rgba(0,0,0,0.35)_45%,rgba(0,0,0,0.4)_100%)]" />
        <div className="landing-grain absolute inset-0 opacity-35 mix-blend-screen" />
        <p className="absolute bottom-4 right-4 border border-[var(--accent-primary)] bg-black/70 px-3 py-1 font-mono text-[11px] tracking-[0.2em] text-[var(--accent-primary)]">
          BERLIN 03:12 AM
        </p>
      </div>
      <div className="fade-in border-y border-white/20 py-4 text-sm text-white/55 md:col-span-2">
        Built on public event data and streaming signals for booking teams.
      </div>
    </section>
  );
}
