"use client";

import * as React from "react";
import Image from "next/image";
import {
    Accordion,
    AccordionItem,
    AccordionTrigger,
    AccordionContent,
} from "@/components/ui/accordion";
import { Separator } from "@/components/ui/separator";
import { Bell, Bot, Brain, Check, ChevronDown, Inbox, Megaphone, Package, PanelBottomOpen, Search } from "lucide-react";
import { cn } from "@/lib/utils";

type PlanKey = "basic" | "pro" | "ultra" | "enterprise";

const PLANS: PlanKey[] = ["basic", "pro", "ultra", "enterprise"];
const PLAN_LABEL: Record<PlanKey, string> = {
    basic: "Basic",
    pro: "Pro",
    ultra: "Ultra",
    enterprise: "Enterprise",
};

function Channels({ note }: { note?: string }) {
    return (
        <div className="flex flex-col items-start gap-1">
            <div className="flex flex-wrap items-center -space-x-2">
                {["fb", "ig", "line", "tiktok", "mail", "x", "whatsapp", "telegram"].map((k) => (
                    <span key={k} className="h-6 w-6 rounded-full bg-black/5" />
                ))}
            </div>
            {note && <div className="text-xs text-slate-500">+ {note}</div>}
        </div>
    );
}

function Tick({ active }: { active: boolean }) {
    return (
        <span
            className={cn(
                "inline-flex items-center justify-center rounded-md",
                "h-5 w-5 md:h-6 md:w-6",
                active ? "bg-[#FEE4D6] text-[#F24822]" : "bg-transparent text-transparent"
            )}
        >
            <Check className="h-3.5 w-3.5 md:h-4 md:w-4" />
        </span>
    );
}


type RowVal = string | number | boolean;

const GROUPS: {
    key: string;
    icon?: React.ReactNode;
    title: string;
    rows: { label: string; values: Partial<Record<PlanKey, RowVal>> }[];
}[] = [
        {
            key: "platform",
            title: "แพลตฟอร์มแชท",
            rows: [
                {
                    label: "",
                    values: {
                        basic: "", pro: "", ultra: "Website Live Chat", enterprise: "Website Live Chat",
                    },
                },
            ],
        },
        {
            key: "chat",
            title: "จัดการระบบแชท",
            rows: [
                { label: "จำนวนแอดมิน", values: { basic: 5, pro: 10, ultra: "15 หรือ ตามข้อตกลง", enterprise: "ไม่จำกัด" } },
                { label: "บัญชีแชทร้านค้า", values: { basic: 3, pro: 4, ultra: 5, enterprise: "ไม่จำกัด" } },
                { label: "จัดการแชทแบบเดี่ยว", values: { basic: true, pro: true, ultra: true, enterprise: true } },
                { label: "จัดการแชทแบบทีม, แผนก", values: { basic: true, pro: true, ultra: true, enterprise: true } },
                { label: "แปลภาษา", values: { basic: true, pro: true, ultra: true, enterprise: true } },
                { label: "แยกกลุ่ม OA", values: { basic: false, pro: true, ultra: true, enterprise: true } },
                { label: "ตอบกลับลูกค้าด้วย ข้อความ, รูปภาพ, ไฟล์แนบ, การ์ด, ลิงก์", values: { basic: false, pro: true, ultra: true, enterprise: true } },
                { label: "แชทภายในแบบ แชทซ้อนแชท", values: { basic: false, pro: true, ultra: true, enterprise: true } },
                { label: "บันทีกข้อมูลลูกค้า", values: { basic: true, pro: true, ultra: true, enterprise: true } },
                { label: "บันทึกข้อมูลลูกค้ารูปแบบบริษัท", values: { basic: true, pro: true, ultra: true, enterprise: true } },
                { label: "โน็ตสำหรับแอดมินไม่จำกัด", values: { basic: true, pro: true, ultra: true, enterprise: true } },
                { label: "จัดลำดับความสำคัญแชท", values: { basic: true, pro: true, ultra: true, enterprise: true } },
                { label: "จับเวลาแอดมินในการตอบลูกค้า", values: { basic: true, pro: true, ultra: true, enterprise: true } },
                { label: "เพิ่ม, ลบ, แก้ไข Tag", values: { basic: true, pro: true, ultra: true, enterprise: true } },
                { label: "คลังสื่อ เก็บไฟล์และภาพ", values: { basic: "500MB", pro: "1GB", ultra: "2GB", enterprise: "ไม่จำกัด" } },
                { label: "นัดหมายลงปฏิทิน", values: { basic: true, pro: true, ultra: true, enterprise: true } },
                { label: "แชทสำหรับภายใน แบบกลุ่ม, แผนก, ทีม, เดี่ยว", values: { basic: false, pro: true, ultra: true, enterprise: true } },
                { label: "มอบหมายแชท แผนก, ทีม, เดี่ยว, AI, บอท", values: { basic: true, pro: true, ultra: true, enterprise: true } },
                { label: "เก็บ log ทุกการใช้งานของแอดมิน", values: { basic: false, pro: false, ultra: true, enterprise: true } },
                { label: "ค้นหาชื่อลูกค้า", values: { basic: true, pro: true, ultra: true, enterprise: true } },
                { label: "Sort ได้จาก ชื่อ, แท็ก, แชท, แอดมิน, ทีม, แผนก", values: { basic: true, pro: true, ultra: true, enterprise: true } },
                { label: "บันทึกการตอบแชททางลัดของแอดมิน", values: { basic: true, pro: true, ultra: true, enterprise: true } },
                { label: "ลิงก์สินค้าในคลังจากเว็บ, Shopee, Lazada", values: { basic: false, pro: false, ultra: true, enterprise: true } },
                { label: "จัดการใบเสนอราคา", values: { basic: false, pro: false, ultra: true, enterprise: true } },
                { label: "ติดตามการสั่งซื้อลูกค้า", values: { basic: false, pro: false, ultra: true, enterprise: true } },
                { label: "ดูประวัติการซื้อของลูกค้า", values: { basic: false, pro: false, ultra: true, enterprise: true } },
                { label: "นัดหมายลูกค้าลงปฎิทิน หรือ เชื่อมต่อกับ Google Calendar", values: { basic: false, pro: false, ultra: true, enterprise: true } },
                { label: "ติดตามขนส่งลูกค้า", values: { basic: false, pro: false, ultra: true, enterprise: true } },
            ],
            icon: <PanelBottomOpen />
        },
        {
            key: "ai",
            title: "จัดการ AI",
            rows: [
                { label: "AI ช่วยตอบ", values: { basic: true, pro: true, ultra: true, enterprise: true } },
                { label: "ตัวเลือกใช้การช่วยตอบแชท", values: { basic: true, pro: true, ultra: true, enterprise: true } },
                { label: "วิเคราะห์พฤติกรรมของลูกค้า", values: { basic: true, pro: true, ultra: true, enterprise: true } },
                { label: "เทรนให้รู้จักกับบริษัท", values: { basic: true, pro: true, ultra: true, enterprise: true } },
                { label: "สามารถตอบข้อมูลบริษัทของลูกค้าได้อย่างมีประสิทธิภาพ", values: { basic: true, pro: true, ultra: true, enterprise: true } },
                { label: "ที่ปรึกษาสำหรับแอดมิน", values: { basic: true, pro: true, ultra: true, enterprise: true } },
            ],
            icon: <Brain />
        },
        {
            key: "bot",
            title: "จัดการบอท",
            rows: [
                { label: "ข้อความต้อนรับ", values: { basic: true, pro: true, ultra: true, enterprise: true } },
                { label: "ส่งข้อความตามเงื่อนไข ช่องทาง แท็ก เวลา", values: { basic: true, pro: true, ultra: true, enterprise: true } },
                { label: "ส่งแชทอัตโนมัติ", values: { basic: true, pro: true, ultra: true, enterprise: true } },
                { label: "ตั้งค่าตอบคำถามตามระยะเวลาที่กำหนด", values: { basic: false, pro: true, ultra: true, enterprise: true } },
                { label: "ตั้งค่าการตอบคำถามตามเซ็ทคีย์เวิร์ดที่กำหนดไว้", values: { basic: false, pro: false, ultra: true, enterprise: true } },
            ],
            icon: <Bot />
        },
        {
            key: "broadcast",
            title: "จัดการบรอดแคสต์",
            rows: [
                { label: "แยกประเภทลูกค้า แท็กแชท แท็กรายชื่อ แท็กเคส", values: { basic: true, pro: true, ultra: true, enterprise: true } },
                { label: "ส่งข้อความตามเงื่อนไข ช่องทาง แท็ก เวลา", values: { basic: true, pro: true, ultra: true, enterprise: true } },
            ],
            icon: <Megaphone />
        },
        {
            key: "analytics",
            title: "จัดการระบบช่วยวิเคราะห์",
            rows: [
                { label: "วิเคราะห์แยกช่องทาง เลือกช่วงเวลาได้", values: { basic: true, pro: true, ultra: true, enterprise: true } },
                { label: "แยกวิเคราะห์รายแอดมิน, ทีม, แผนก", values: { basic: false, pro: true, ultra: true, enterprise: true } },
                { label: "รายงานความเร็วในการแชทรายแอดมิน, ทีม, แผนก", values: { basic: true, pro: true, ultra: true, enterprise: true } },
                { label: "ดาวน์โหลดรายงานรูปแบบ Excel", values: { basic: false, pro: false, ultra: true, enterprise: true } },
            ],
            icon: <Search />
        },
        {
            key: "data",
            title: "จัดการคลาวน์จัดเก็บข้อมูล",
            rows: [
                { label: "ประวัติมีเดียในแชทย้อนหลัง", values: { basic: "1 ปี", pro: "1 ปี", ultra: "3 ปี", enterprise: "ตามข้อตกลง" } },
                { label: "Media ในแชท พื้นที่จัดเก็บ คลังสื่อ ไฟล์และภาพ", values: { basic: "500 MB", pro: "1 GB", ultra: "2 GB", enterprise: "ไม่จำกัด" } },
                { label: "ตรวจสอบข้อมูลย้อนหลัง", values: { basic: "1 ปี", pro: "1 ปี", ultra: "3 ปี", enterprise: "3 ปี" } },
            ],
            icon: <Package />
        },
        {
            key: "notify",
            title: "จัดการแจ้งเตือน",
            rows: [
                { label: "ตั้งค่าการแจ้งเตือนไปยังผู้บริหาร", values: { basic: false, pro: false, ultra: true, enterprise: true } },
                { label: "ตั้งค่าการแจ้งเตือนไปยังแอดมิน", values: { basic: false, pro: false, ultra: true, enterprise: true } },
            ],
            icon: <Bell />
        },
    ];

function RenderIcon({ icon }: { icon?: string }) {
    if (!icon) return null;
    return (
        <Image
            src={`/images/icon/${icon}_icon.png`}
            alt={icon}
            width={24}
            height={24}
            className="w-6 h-6 rounded-full border-2 border-white bg-white"
        />
    );
}

export default function FeatureComparison() {
    return (
        <section className="w-full py-12">
            <div className="container mx-auto px-4">
                <div className="text-center space-y-2">
                    <div className="flex items-center justify-center mb-4">
                        <Image src="/images/brand-icon.png" alt="inblox" width={132} height={44} />
                    </div>
                    <h2 className="text-2xl md:text-3xl font-bold">รายละเอียดเพิ่มเติม</h2>
                    <p className="text-[#736862]">
                        จัดการแชทได้ทุกช่องทาง สร้างความประทับใจให้ลูกค้าอย่างต่อเนื่อง เพิ่มโอกาสการขายได้ตลอด 24 ชั่วโมง
                    </p>
                </div>

                <div className="mt-8  rounded-2xl ring-1 ring-black/5">
                    <div className="bg-white">
                        <div className="px-4 md:px-6 top-[72px] sticky z-10 bg-white">
                            <div
                                className="hidden md:grid gap-4 py-4 grid-cols-[minmax(220px,1.2fr)_repeat(4,minmax(160px,1fr))]"
                            >
                                <div className="md:text-base font-medium text-left">แพลตฟอร์มแชท</div>
                                {PLANS.map((p) => (
                                    <div key={p} className="text-center font-semibold">{PLAN_LABEL[p]}</div>
                                ))}
                            </div>

                            <div className="grid grid-cols-4 gap-2 py-3 text-center md:hidden">
                                {PLANS.map((p) => (
                                    <div key={p} className="font-semibold text-sm text-slate-900">
                                        {PLAN_LABEL[p]}
                                    </div>
                                ))}
                            </div>

                            <Separator />

                            <div className="hidden md:grid gap-2 md:gap-4 py-3 md:py-4 grid-cols-[minmax(110px,1.6fr)_repeat(4,minmax(0,1fr))] md:grid-cols-[minmax(220px,1.2fr)_repeat(4,minmax(160px,1fr))]">
                                <div className="hidden md:block" />
                                <div className="flex justify-center -space-x-2">
                                    {["facebook", "instagram", "line", "tiktok"].map((k) => <RenderIcon key={k} icon={k} />)}
                                </div>
                                <div className="flex justify-center -space-x-2">
                                    {["facebook", "instagram", "line", "tiktok", "wechat", "whatsapp"].map((k) => <RenderIcon key={k} icon={k} />)}
                                </div>
                                <div className="flex justify-center -space-x-2">
                                    {["facebook", "instagram", "line", "tiktok", "wechat", "whatsapp", "telegram"].map((k) => <RenderIcon key={k} icon={k} />)}
                                </div>
                                <div className="flex justify-center -space-x-2">
                                    {["facebook", "instagram", "line", "tiktok", "wechat", "whatsapp", "telegram", "shopee", "lazada"].map((k) => <RenderIcon key={k} icon={k} />)}
                                </div>
                            </div>
                        </div>

                        <Accordion type="multiple" className="px-2 md:px-6 mt-4">
                            {GROUPS.slice(1).map((g) => (
                                <AccordionItem key={g.key} value={g.key} className="border-b border-[#F1F5F9]">
                                    <AccordionTrigger
                                        className="
                                          group grid w-full items-center text-left no-underline [&>svg]:hidden before:content-none
                                          gap-2 md:gap-4 py-3 md:py-4
                                          grid-cols-[minmax(110px,1.6fr)_repeat(4,minmax(0,1fr))]
                                          md:grid-cols-[minmax(220px,1.2fr)_repeat(4,minmax(160px,1fr))]
                                        "
                                    >
                                        <div className="flex items-center gap-2 md:gap-3">
                                            <span className="inline-flex h-6 w-6 md:h-8 md:w-8 p-1 items-center justify-center text-[#F24822] rounded-lg bg-[#FEE4D6]">
                                                {g?.icon ? g.icon : ""}
                                            </span>
                                            <span className="text-sm md:text-lg font-semibold text-slate-900">{g.title}</span>
                                        </div>
                                        <div />
                                        <div />
                                        <div />
                                        <div className="justify-self-end pr-1 md:pr-2">
                                            <ChevronDown className="h-4 w-4 text-slate-400 transition-transform group-data-[state=open]:rotate-180" />
                                        </div>
                                    </AccordionTrigger>


                                    <AccordionContent className="overflow-hidden">
                                        <div className="pb-4">
                                            <div className="divide-y divide-transparent">
                                                {g.rows.map((r, idx) => (
                                                    <div key={idx}>
                                                        <div
                                                            className="
                                                              hidden md:grid items-center gap-4 py-3
                                                              grid-cols-[minmax(220px,1.2fr)_repeat(4,minmax(160px,1fr))]
                                                            "
                                                        >
                                                            <div className="text-slate-800">{r.label}</div>
                                                            {PLANS.map((p) => {
                                                                const v = r.values[p];
                                                                return (
                                                                    <div key={p} className="flex items-center justify-center">
                                                                        {typeof v === "boolean" ? (
                                                                            <Tick active={v} />
                                                                        ) : (
                                                                            <span className="text-slate-800">{v ?? "-"}</span>
                                                                        )}
                                                                    </div>
                                                                );
                                                            })}
                                                        </div>

                                                        <div className="md:hidden py-3">
                                                            <div className="px-4 text-slate-900 font-medium leading-snug">
                                                                {r.label}
                                                            </div>

                                                            <div className="mt-2 grid grid-cols-4 gap-y-3 text-center px-4">
                                                                {PLANS.map((p) => {
                                                                    const v = r.values[p];
                                                                    return (
                                                                        <div key={p} className="flex items-center justify-center">
                                                                            {typeof v === "boolean" ? (
                                                                                <Tick active={v} />
                                                                            ) : (
                                                                                <span className="text-slate-900 text-sm md:text-base">
                                                                                    {v ?? "-"}
                                                                                </span>
                                                                            )}
                                                                        </div>
                                                                    );
                                                                })}
                                                            </div>
                                                        </div>
                                                    </div>
                                                ))}

                                            </div>
                                        </div>
                                    </AccordionContent>

                                </AccordionItem>
                            ))}
                        </Accordion>
                    </div>
                </div>
            </div>
        </section>
    );
}
