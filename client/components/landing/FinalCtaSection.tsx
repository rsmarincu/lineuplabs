type FinalCtaSectionProps = {
  onRequestEarlyAccess: () => void;
};

export function FinalCtaSection({ onRequestEarlyAccess }: FinalCtaSectionProps) {
  return (
    <section id="cta" className="relative mx-auto max-w-7xl px-6 pb-24 md:px-10">
      <div className="fade-in relative overflow-hidden border border-white/20 p-8 md:p-14">
        <div
          className="absolute inset-0 bg-cover bg-center grayscale contrast-125"
          style={{
            backgroundImage:
              "url('https://assets.beatportal.com/images/transforms/content-item/_1200x630_crop_center-center_none/UKUndergroundClub_BPHeader_1920x1080_1-1742576415.png')",
          }}
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(0,0,0,0.85),rgba(0,0,0,0.7))]" />
        <div className="landing-grain absolute inset-0 opacity-30" />
        <div className="relative z-10">
          <h2 className="max-w-4xl text-4xl font-semibold uppercase leading-[0.95] md:text-6xl">
            Stop Guessing.
            <br />
            Start Booking With Signal.
          </h2>
          <button
            type="button"
            onClick={onRequestEarlyAccess}
            className="mt-8 inline-block border border-[var(--accent-primary)] bg-[var(--accent-primary)] px-8 py-3 text-sm font-semibold uppercase tracking-[0.1em] text-black transition hover:brightness-110"
          >
            Request Early Access
          </button>
          <p className="mt-5 font-mono text-xs uppercase tracking-[0.12em] text-white/75">
            Early Access - Limited Cities
          </p>
        </div>
      </div>
    </section>
  );
}
