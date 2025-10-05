"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import type { ActiveTab } from "@/app/legal/Legal";

interface HeaderProps {
    activeTab: ActiveTab;
    onTabChange?: (tab: ActiveTab) => void;
}

function getTitleAndButton(activeTab: ActiveTab) {
    if (activeTab === "privacy") {
        return { titleText: "นโยบายความเป็นส่วนตัว", buttonText: "เงื่อนไขการใช้บริการ" };
    }
    return { titleText: "เงื่อนไขการใช้บริการ", buttonText: "นโยบายความเป็นส่วนตัว" };
}

export default function Header({ activeTab, onTabChange }: HeaderProps) {
    const { titleText, buttonText } = getTitleAndButton(activeTab);

    return (
        <div className="hidden md:flex container mx-auto flex-col gap-2 pt-12 pb-4">
            <div>
                <Image src="/images/brand-icon.png" alt="Inblox Logo" className="mb-1" width={116} height={40} />
            </div>

            <div className="flex items-center justify-between">
                <h1 className="text-3xl font-bold">{titleText}</h1>
                <Button
                    className="text-[#F24822] bg-[#FEE4D6] hover:bg-[#FEE4D6] focus:ring-0 font-semibold"
                    onClick={() => onTabChange?.(activeTab === "privacy" ? "terms" : "privacy")}
                >
                    {buttonText}
                </Button>
            </div>
        </div>
    );
}
