"use client";

import { PlansPricing } from "@/components/features/home/PlansPricing";
import PriceSection from "@/components/features/price/PriceSection";
import * as React from "react";

export function Price() {
  return (
    <section className="w-full">
      <PlansPricing />

      <PriceSection />
    </section>
  );
}
