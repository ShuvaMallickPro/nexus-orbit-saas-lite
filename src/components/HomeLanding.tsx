import { Suspense } from "react";
import { Hero } from "@/components/sections/hero";
import { TrustedBy } from "@/components/sections/trusted-by";
import { FeaturesGrid } from "@/components/sections/features-grid";
import { Problem } from "@/components/sections/problem";
import { ValueProposition } from "@/components/sections/value-proposition";
import { Features } from "@/components/sections/features";
import { WallOfLove } from "@/components/sections/wall-of-love";
import { Pricing } from "@/components/pricing";
import { Stats } from "@/components/sections/stats";
import { FAQ } from "@/components/sections/faq";
import { CTA } from "@/components/sections/cta";

function PricingSectionFallback() {
  return <div style={{ minHeight: "28rem" }} aria-hidden />;
}

/** Lite marketing landing sections (no DB) / মার্কেটিং ল্যান্ডিং সেকশন */
export function HomeLanding() {
  return (
    <>
      <Hero />
      <TrustedBy />
      <FeaturesGrid />
      <Problem />
      <ValueProposition />
      <Features />
      <WallOfLove />
      <Suspense fallback={<PricingSectionFallback />}>
        <Pricing />
      </Suspense>
      <Stats />
      <FAQ />
      <CTA />
    </>
  );
}
