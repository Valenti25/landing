import React from "react";

import { HeroSection } from "@/components/features/home/HeroSection";
import { CustomerSection } from "@/components/features/home/CustomerSection";
import { OurFeaturesSection } from "@/components/features/home/OurFeaturesSection";
import { AllFeaturesSection } from "@/components/features/home/AllFeaturesSection";
import { FeatureDetailsSection } from "@/components/features/home/FeatureDetailsSection";
import { AutoResponseAiSection } from "@/components/features/home/AutoResponseAiSection";
import { PlansPricing } from "@/components/features/home/PlansPricing";
import { FAQSection } from "@/components/features/home/FAQSection";
import { ContactSection } from "@/components/features/home/ContactSection";
import ContactElement from "./features/elements/ContactElement";
import Image from "next/image";

export function Home() {
  return (
    <>
      <div className="container mx-auto flex lg:hidden justify-center mt-10">
        <Image src="/images/inblox-hero-section.png" height={44} width={132} alt="hero-logo-inblocx" />
      </div>

      <HeroSection />

      <CustomerSection />

      <OurFeaturesSection />

      <AllFeaturesSection />

      <FeatureDetailsSection />

      <AutoResponseAiSection />

      <PlansPricing />

      <FAQSection />

      <ContactElement />
    </>
  );
}
