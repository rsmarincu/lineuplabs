import { problemStatements } from "./data";

export function ProblemSolutionSection() {
  return (
    <section className="relative mx-auto grid max-w-7xl gap-8 border-t border-b border-white/20 px-6 py-20 md:grid-cols-[220px_1fr] md:px-10">
      <div className="fade-in flex items-center md:justify-center">
        <p className="text-5xl font-semibold uppercase tracking-[0.15em] text-white/20 md:-rotate-90 md:text-7xl">
          Guesswork
        </p>
      </div>
      <div className="fade-in space-y-14">
        {problemStatements.map((statement, index) => (
          <div key={statement} className="max-w-3xl border-l border-white/20 pl-6">
            <p className="font-mono text-sm text-[var(--accent-primary)]">
              {String(index + 1).padStart(2, "0")}
            </p>
            <p className="mt-2 text-2xl uppercase leading-tight text-white/92 md:text-4xl">
              {statement}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
