"use client";

import Header from "@/components/features/legal/Header";
import TabContent from "@/components/features/legal/TabContent";
import { useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";

export type ActiveTab = "privacy" | "terms";

export default function PrivacyPolicy() {
    const router = useRouter();
    const searchParams = useSearchParams();

    const initialTab = useMemo<ActiveTab>(() => {
        const s = (searchParams.get("section") || "").toLowerCase();
        return s === "terms" ? "terms" : "privacy";
    }, [searchParams]);

    const [activeTab, setActiveTab] = useState<ActiveTab>(initialTab);

    useEffect(() => {
        setActiveTab(initialTab);
    }, [initialTab]);

    const handleTabChange = (tab: ActiveTab) => {
        setActiveTab(tab);

        const sp = new URLSearchParams(Array.from(searchParams.entries()));
        sp.set("section", tab);

        router.replace(`/legal?${sp.toString()}`, { scroll: false });
    };

    return (
        <>
            {/* Header */}
            <Header activeTab={activeTab} onTabChange={handleTabChange} />

            {/* Tab Content */}
            <TabContent activeTab={activeTab} />
        </>
    );
}