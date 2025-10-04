import React from "react";
import CardContent from "@/components/features/features/CardContent";
import Feature1 from "./elements/Feature1";
import ContactElement from "./elements/ContactElement";
import { AutoResponseAiSection } from "@/components/features/home/AutoResponseAiSection";

export function Features() {
  return (
    <>
      <div className="pt-12 md:px-6 md:container mx-auto space-y-10 md:space-y-16">
        <CardContent imgSrc="/images/feature-1.png" imgPosition="right" element={<Feature1 />} />
        <AutoResponseAiSection />
      </div>

      <ContactElement />
    </>
  );
}
