"use client";

import { useState } from "react";
import { DjGridSection } from "./DjGridSection";
import { EarlyAccessModal } from "./EarlyAccessModal";
import { FeaturesSection } from "./FeaturesSection";
import { FinalCtaSection } from "./FinalCtaSection";
import { HeroSection } from "./HeroSection";
import { ProblemSolutionSection } from "./ProblemSolutionSection";
import { StatementSection } from "./StatementSection";
import { TopBrandBar } from "./TopBrandBar";

export function LandingPage() {
  const [isEarlyAccessOpen, setIsEarlyAccessOpen] = useState(false);

  return (
    <main className="relative overflow-x-hidden bg-[var(--background)] text-[var(--foreground)]">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(180,240,0,0.12),transparent_30%)]" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_70%_at_50%_110%,rgba(180,240,0,0.26)_0%,rgba(180,240,0,0.08)_36%,transparent_62%)]" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[34vh] bg-[repeating-linear-gradient(90deg,transparent_0_14px,rgba(180,240,0,0.28)_14px_17px)] opacity-70 [mask-image:linear-gradient(to_top,black_0%,transparent_88%)]" />
      <div className="pointer-events-none absolute inset-0 bg-[repeating-radial-gradient(circle_at_70%_120%,rgba(255,255,255,0.12)_0_2px,transparent_2px_22px)] opacity-45" />
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,transparent_0%,rgba(0,0,0,0.65)_100%)]" />

      <TopBrandBar />
      <HeroSection onRequestEarlyAccess={() => setIsEarlyAccessOpen(true)} />
      <ProblemSolutionSection />
      <DjGridSection />
      <FeaturesSection />
      <StatementSection />
      <FinalCtaSection onRequestEarlyAccess={() => setIsEarlyAccessOpen(true)} />
      <EarlyAccessModal
        isOpen={isEarlyAccessOpen}
        onClose={() => setIsEarlyAccessOpen(false)}
      />
    </main>
  );
}
