import type { BillingKey, Plan } from "./types";

export const BILLING_LABEL: Record<BillingKey, string> = {
    quarter: "3 เดือน",
    half: "6 เดือน",
    year: "รายปี",
};

export const BILLING_NOTE: Record<BillingKey, string | null> = {
    quarter: null,
    half: "ประหยัด 5%",
    year: "ประหยัด 20%",
};

// ส่วนลดต่อรอบบิล (ตัวคูณ)
export const BILLING_MULTIPLIER: Record<BillingKey, number> = {
    quarter: 1,
    half: 0.95,
    year: 0.8,
};

export const PLANS: Plan[] = [
    {
        key: "free",
        name: "Free",
        desc: "สำหรับธุรกิจเริ่มต้น อยากทดลองใช้งานฟรีเพื่อทดลอง",
        basePrice: 0,
        freeText: "ฟรี 1 เดือน",
        ctaText: "ติดต่อเรา",
        features: [
            "บรอดแคสต์",
            "แดชบอร์ดวิเคราะห์ข้อมูล",
            "รองรับทุกหน้าจอ คอมพิวเตอร์, ไอแพด, มือถือ",
            "รองรับหลายช่องทาง",
        ],
    },
    {
        key: "basic",
        name: "Basic",
        desc: "สำหรับธุรกิจขนาดเล็กที่ต้องการรวมแชททั้งหมดทั้งแอปในที่เดียว",
        basePrice: 2500,
        ctaText: "ดูฟีเจอร์",
        features: [
            "บรอดแคสต์",
            "แดชบอร์ดวิเคราะห์ข้อมูล",
            "บอทช่วยตอบแชท",
            "รองรับทุกหน้าจอ คอมพิวเตอร์, ไอแพด, มือถือ",
            "รองรับหลายช่องทาง",
        ],
    },
    {
        key: "pro",
        name: "Pro",
        desc: "สำหรับทีมที่กำลังเติบโตต้องการระบบอัตโนมัติและข้อมูลเชิงลึกเพื่อเพิ่มประสิทธิภาพ",
        basePrice: 4000,
        ctaText: "ดูฟีเจอร์",
        features: [
            "บรอดแคสต์",
            "แดชบอร์ดวิเคราะห์ข้อมูล",
            "บอทช่วยตอบแชท",
            "ตั้งค่าคอนเวอร์เซชันโฟลว์ (Flow Builder)",
            "รองรับทุกหน้าจอ",
            "รองรับหลายช่องทาง",
        ],
    },
    {
        key: "ultra",
        name: "Ultra",
        desc: "สำหรับธุรกิจที่มองหาแชทหลายช่องทางและประสบการณ์ลูกค้าแบบอัตโนมัติเต็มรูปแบบด้วย AI",
        basePrice: 5000,
        ctaText: "ดูฟีเจอร์",
        tag: "รวมทุกฟีเจอร์",
        highlight: true,
        features: [
            "บรอดแคสต์",
            "แดชบอร์ดวิเคราะห์ข้อมูล",
            "บอทช่วยตอบแชท (AI ช่วยตอบ)",
            "ตั้งค่าโฟลว์อัตโนมัติแบบเต็มรูปแบบ",
            "รองรับทุกหน้าจอ",
            "รองรับหลายช่องทาง",
        ],
        extra: "+ Website Live Chat",
    },
    {
        key: "enterprise",
        name: "Enterprise",
        desc: "สำหรับธุรกิจที่มองหาแชทขนาดใหญ่และต้องการโซลูชันเฉพาะ",
        basePrice: 0,
        ctaText: "ติดต่อเรา",
        features: [
            "ทุกฟีเจอร์",
            "จำนวนแชทไม่จำกัดข้อความ",
            "มีทีมคอยดูแลโดยเฉพาะ",
            "ตั้งค่าโฟลว์เฉพาะทาง",
            "รองรับทุกหน้าจอ",
            "รองรับหลายช่องทาง",
        ],
        extra: "+ Website Live Chat",
    },
];
