"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { Button } from "../ui/button";

export function CookieConsent() {
    const [open, setOpen] = useState(true);
    const [showPrefs, setShowPrefs] = useState(false);
    const [analytics, setAnalytics] = useState(true);
    const [marketing, setMarketing] = useState(true);

    useEffect(() => {
        const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, []);

    if (!open) return null;

    return (
        <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="cookie-title"
            className="
              fixed inset-x-0 bottom-2 mx-2 sm:mx-6 z-[100]
              rounded-xl bg-white p-4 shadow-[0_-12px_32px_-8px_rgba(0,0,0,0.2)]
              md:inset-auto md:left-6 md:bottom-6 md:w-[min(92vw,420px)] xl:w-[524px]
              md:rounded-xl md:shadow-2xl
              space-y-2
            "
        >
            {/* Header */}
            <div className="mb-2.5 flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <Image
                        src="/images/brand-icon.png"
                        alt="inblox"
                        width={132}
                        height={44}
                        className="h-9 xl:h-11 w-auto"
                    />
                </div>
                <button
                    onClick={() => setOpen(false)}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-gray-500 hover:bg-gray-100 sm:hidden"
                    aria-label="ปิด"
                >
                    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                </button>
            </div>

            {/* Title */}
            <h2 id="cookie-title" className="text-lg sm:text-xl lg:text-2xl font-extrabold tracking-tight text-gray-900">
                เว็บไซต์มีการใช้งานคุกกี้!
            </h2>

            {/* Description */}
            <p className="mt-2 text-sm lg:text-lg leading-6 text-[#303542B2]">
                เพื่อเพิ่มประสิทธิภาพและประสบการณ์ที่ดีในการใช้งานเว็บไซต์ของท่าน
                ท่านสามารถอ่าน รายละเอียดเพิ่มเติมได้ที่ นโยบายความเป็นส่วนตัว{" "}
                <a href="/legal?section=privacy" className="underline font-medium">
                    นโยบายความเป็นส่วนตัว
                </a>{" "}
                และ{" "}
                <a href="/legal" className="underline font-medium">
                    นโยบายคุกกี้
                </a>
            </p>

            {/* Preferences */}
            {showPrefs ? (
                <div className="mt-3.5 rounded-lg border border-gray-200 bg-gray-50 p-3">
                    <div className="space-y-2.5">
                        <PrefRow
                            title="คุกกี้ที่จำเป็น"
                            desc="จำเป็นต่อการทำงานพื้นฐานของเว็บไซต์และไม่สามารถปิดได้"
                            checked
                            disabled
                        />
                        <PrefRow
                            title="คุกกี้วิเคราะห์"
                            desc="ช่วยให้เราเข้าใจการใช้งานเพื่อปรับปรุงประสบการณ์ของคุณ"
                            checked={analytics}
                            onChange={setAnalytics}
                        />
                        <PrefRow
                            title="คุกกี้การตลาด"
                            desc="ใช้เพื่อแสดงคอนเทนต์/โฆษณาที่สอดคล้องกับความสนใจของคุณ"
                            checked={marketing}
                            onChange={setMarketing}
                        />
                    </div>

                    <div className="mt-3 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
                        <Button
                            onClick={() => setShowPrefs(false)}
                            className="h-10 w-full rounded-lg border border-gray-300 text-black px-4 text-sm font-medium bg-gray-50 hover:bg-white sm:w-auto"
                        >
                            ยกเลิก
                        </Button>
                        <Button
                            onClick={() => setOpen(false)}
                            className="h-10 w-full rounded-lg bg-[#FF6730] px-5 text-sm font-semibold text-white hover:brightness-95 sm:w-auto"
                        >
                            บันทึกการตั้งค่า
                        </Button>
                    </div>
                </div>
            ) : (
                <div className="mt-4 w-full flex gap-2 flex-row sm:justify-between">
                    <Button
                        onClick={() => setShowPrefs(true)}
                        className="h-10 flex-1 rounded-lg bg-orange-50 px-5 text-sm font-semibold text-[#FF6730] hover:bg-orange-100"
                    >
                        ตั้งค่าคุกกี้
                    </Button>
                    <Button
                        onClick={() => setOpen(false)}
                        className="h-10 flex-1 rounded-lg bg-[#FF6730] px-6 text-sm font-semibold text-white hover:bg-[#ff6730f1] hover:brightness-95"
                    >
                        ยอมรับทั้งหมด
                    </Button>
                </div>
            )}
        </div>
    );
}

function PrefRow({
    title,
    desc,
    checked,
    onChange,
    disabled,
}: {
    title: string;
    desc: string;
    checked?: boolean;
    onChange?: (v: boolean) => void;
    disabled?: boolean;
}) {
    const id = title.replace(/\s+/g, "-").toLowerCase();
    return (
        <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
                <div className="text-sm font-semibold text-gray-900">{title}</div>
                <div className="text-[13px] leading-5 text-gray-600">{desc}</div>
            </div>

            {/* smaller switch */}
            <label className="relative inline-flex cursor-pointer select-none items-center">
                <input
                    id={id}
                    type="checkbox"
                    className="peer sr-only"
                    checked={!!checked}
                    disabled={disabled}
                    onChange={(e) => onChange?.(e.target.checked)}
                />
                <span
                    className={`h-5 w-9 rounded-full transition-colors ${disabled ? "bg-gray-200" : "bg-gray-300 peer-checked:bg-[#FF6730]"}`}
                />
                <span
                    className={`absolute left-0.5 top-0.5 h-4 w-4 rounded-full bg-white shadow transition-transform ${disabled ? "" : "peer-checked:translate-x-4"}`}
                />
            </label>
        </div>
    );
}
