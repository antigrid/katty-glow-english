"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { LandingContent, PricingPlan, TariffId } from "@/content";
import { trackEvent } from "@/lib/analytics";
import { captureUtmsFromLocation } from "@/lib/utm";
import { AuthorSection } from "@/components/sections/AuthorSection";
import { CourseShowcase } from "@/components/sections/CourseShowcase";
import { FAQAccordion } from "@/components/sections/FAQAccordion";
import { Footer } from "@/components/sections/Footer";
import { Header } from "@/components/sections/Header";
import { HeroSection } from "@/components/sections/HeroSection";
import { LeadForm } from "@/components/sections/LeadForm";
import { MethodSection } from "@/components/sections/MethodSection";
import { PainCards } from "@/components/sections/PainCards";
import { PricingCards } from "@/components/sections/PricingCards";
import { PricingComparison } from "@/components/sections/PricingComparison";
import { ProgramAccordion } from "@/components/sections/ProgramAccordion";
import { ResultCards } from "@/components/sections/ResultCards";
import { StickyMobileCTA } from "@/components/sections/StickyMobileCTA";
import { TestimonialsSlider } from "@/components/sections/TestimonialsSlider";
import { TrustStrip } from "@/components/sections/TrustStrip";

type LandingPageProps = {
  content: LandingContent;
};

export function LandingPage({ content }: LandingPageProps) {
  const recommendedPlan = useMemo(
    () => content.pricing.plans.find((plan) => plan.featured) || content.pricing.plans[0],
    [content.pricing.plans]
  );
  const [selectedTariff, setSelectedTariff] = useState<TariffId>(recommendedPlan.id);
  const scrollMilestones = useRef({ "50": false, "90": false });

  useEffect(() => {
    captureUtmsFromLocation();

    function handleScroll() {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      if (scrollable <= 0) return;
      const depth = Math.round((window.scrollY / scrollable) * 100);

      if (depth >= 50 && !scrollMilestones.current["50"]) {
        scrollMilestones.current["50"] = true;
        trackEvent("scroll_50", { language: content.locale });
      }

      if (depth >= 90 && !scrollMilestones.current["90"]) {
        scrollMilestones.current["90"] = true;
        trackEvent("scroll_90", { language: content.locale });
      }
    }

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [content.locale]);

  function selectPlan(plan: PricingPlan) {
    setSelectedTariff(plan.id);
    window.requestAnimationFrame(() => {
      document.getElementById("lead-form")?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }

  return (
    <>
      <Header navigation={content.navigation} language={content.locale} />
      <main className="pb-20 sm:pb-0">
        <HeroSection hero={content.hero} language={content.locale} />
        <TrustStrip items={content.trust} />
        <PainCards pains={content.pains} />
        <MethodSection method={content.method} />
        <CourseShowcase showcase={content.showcase} language={content.locale} />
        <ResultCards results={content.results} />
        <ProgramAccordion program={content.program} language={content.locale} />
        <PricingCards pricing={content.pricing} selectedTariff={selectedTariff} onSelect={selectPlan} language={content.locale} />
        <PricingComparison comparison={content.pricingComparison} />
        <AuthorSection author={content.author} />
        <TestimonialsSlider testimonials={content.testimonials} />
        <FAQAccordion faq={content.faq} language={content.locale} />
        <LeadForm
          config={content.leadForm}
          plans={content.pricing.plans}
          selectedTariff={selectedTariff}
          onTariffChange={selectPlan}
          language={content.locale}
        />
      </main>
      <Footer footer={content.footer} />
      <StickyMobileCTA
        stickyCta={content.stickyCta}
        pricingHref="#pricing"
        leadMagnetHref={content.hero.secondaryCta.href}
        language={content.locale}
      />
    </>
  );
}
