"use client";

import * as React from "react";
import FeatureComparison from "@/components/features/price/FeatureComparison";

export default function PriceSection() {
    return (
        <section className="w-full">
            {/* ตารางฟีเจอร์รายละเอียด */}
            <FeatureComparison />
        </section>
    );
}
