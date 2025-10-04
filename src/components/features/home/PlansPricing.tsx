// 'use client';

// import React, { useRef, useState, useEffect } from 'react';
// import Image from 'next/image';
// import { Check } from 'lucide-react';

// type PlanKey = 'Free' | 'Basic' | 'Pro' | 'Ultra' | 'Enterprise';
// type BillingTerm = 'QTR' | 'HALF' | 'YEAR';
// type Channel = 'facebook' | 'instagram' | 'wechat' | 'lazada' | 'shopee' | 'tiktok' | 'line' | 'telegram' | 'whatsapp';

// type Plan = {
//     name: PlanKey;
//     baseMonthly?: number;
//     buttonText: string;
//     buttonVariant?: 'primary' | 'outline' | 'ghost';
//     features: string[];
//     socialIcons: Channel[];
//     isPopular?: boolean;
//     badge?: string;
//     extraFeature?: string;
//     description?: string;
// };

// const ICON_SRC: Record<Channel, string> = {
//     facebook: '/images/icon/facebook_icon.png',
//     instagram: '/images/icon/instagram_icon.png',
//     tiktok: '/images/icon/tiktok_icon.png',
//     line: '/images/icon/line_icon.png',
//     shopee: '/images/icon/shopee_icon.png',
//     telegram: '/images/icon/telegram_icon.png',
//     whatsapp: '/images/icon/whatsapp_icon.png',
//     wechat: '/images/icon/wechat_icon.png',
//     lazada: '/images/icon/lazada_icon.png',
// };

// const PLANS: Plan[] = [
//     {
//         name: 'Free',
//         buttonText: 'ติดต่อเรา',
//         buttonVariant: 'primary',
//         features: ['บรอดแคสต์', 'แดชบอร์ดวิเคราะห์ข้อมูล', 'รองรับทุกหน้าจอ คอมพิวเตอร์, ไอแพด, มือถือ'],
//         socialIcons: ['facebook', 'line', 'tiktok'],
//         description: 'สำหรับธุรกิจเริ่มต้น อยากทดลองใช้งานฟรีเบื้องต้น',
//     },
//     {
//         name: 'Basic',
//         baseMonthly: 2500,
//         buttonText: 'ดูฟีเจอร์',
//         buttonVariant: 'primary',
//         features: ['บรอดแคสต์', 'แดชบอร์ดวิเคราะห์ข้อมูล', 'บอชช่วยตอบแชต', 'รองรับทุกหน้าจอ คอมพิวเตอร์, ไอแพด, มือถือ'],
//         socialIcons: ['facebook', 'instagram', 'line', 'tiktok'],
//         description: 'สำหรับธุรกิจขนาดเล็กที่ต้องการระบบแชททั้งทีมในแผนเดียว',
//     },
//     {
//         name: 'Pro',
//         baseMonthly: 4000,
//         buttonText: 'ดูฟีเจอร์',
//         buttonVariant: 'primary',
//         features: ['บรอดแคสต์', 'แดชบอร์ดวิเคราะห์ข้อมูล', 'บอชช่วยตอบแชต', 'ตั้งค่าดาวนเชทอัตโนมัติแบบ Flow Builder', 'รองรับทุกหน้าจอ คอมพิวเตอร์, ไอแพด, มือถือ'],
//         socialIcons: ['facebook', 'instagram', 'tiktok', 'line', 'wechat', 'telegram'],
//         description: 'สำหรับทีมที่กำลังเติบโตซึ่งต้องการระบบอัตโนมัติและข้อมูลเชิงลึกเพื่อเพิ่มประสิทธิภาพในการให้บริการ',
//     },
//     {
//         name: 'Ultra',
//         baseMonthly: 5000,
//         buttonText: 'ดูฟีเจอร์',
//         buttonVariant: 'outline',
//         badge: 'รวมทุกฟีเจอร์',
//         isPopular: true,
//         features: ['บรอดแคสต์', 'แดชบอร์ดวิเคราะห์ข้อมูล', 'บอชช่วยตอบแชต', 'ตั้งค่าดาวนเชทอัตโนมัติแบบ Flow Builder', 'AI ช่วยตอบ', 'รองรับทุกหน้าจอ คอมพิวเตอร์, ไอแพด, มือถือ'],
//         socialIcons: ['facebook', 'instagram', 'tiktok', 'line', 'wechat', 'telegram'],
//         extraFeature: '+ Website Live Chat',
//         description: 'สำหรับธุรกิจที่มองหาแชทบอทเก่งๆ และดำเนินการสนทนากับลูกค้าผ่านอัตโนมัติอย่างเต็มรูปแบบด้วย AI',
//     },
//     {
//         name: 'Enterprise',
//         buttonText: 'ติดต่อเรา',
//         buttonVariant: 'primary',
//         features: [
//             'ทุกฟีเจอร์',
//             'จำนวนแชนแนลไม่จำกัดตามความต้องการ',
//             'มีทีมคอยดูแลโดยเฉพาะ',
//             'ตั้งค่าดาวนเชทอัตโนมัติแบบ Flow Builder ขั้นสูง',
//             'รองรับทุกหน้าจอ คอมพิวเตอร์, ไอแพด, มือถือ',
//             'มีการแจ้งเตือนตั้งค่าได้',
//         ],
//         socialIcons: ['facebook', 'instagram', 'tiktok', 'line', 'wechat', 'telegram', 'shopee', 'lazada'],
//         extraFeature: '+ Website Live Chat',
//         description: 'สำหรับธุรกิจที่มองหาแชทบอทเก่งๆ และดำเนินการสนทนากับลูกค้าผ่านอัตโนมัติอย่างเต็มรูปแบบด้วย AI',
//     },
// ];

// const baht = new Intl.NumberFormat('th-TH', { style: 'currency', currency: 'THB', maximumFractionDigits: 0 });

// const TERM_META: Record<BillingTerm, { label: string; months: number; discount: number; saving?: string }> = {
//     QTR: { label: '3 เดือน', months: 3, discount: 0 },
//     HALF: { label: '6 เดือน', months: 6, discount: 0.05, saving: 'ประหยัด 5%' },
//     YEAR: { label: 'รายปี', months: 12, discount: 0.2, saving: 'ประหยัด 20%' },
// };

// const priceFor = (baseMonthly: number, term: BillingTerm) => {
//     const { months, discount } = TERM_META[term];
//     const total = baseMonthly * months * (1 - discount);
//     return { total, perMonth: total / months };
// };

// function useDragScroll<T extends HTMLElement>() {
//     const ref = useRef<T | null>(null);
//     useEffect(() => {
//         const el = ref.current;
//         if (!el) return;
//         let isDown = false, startX = 0, startLeft = 0, vx = 0, lastX = 0, lastT = 0, raf = 0;

//         const onDown = (e: PointerEvent) => {
//             isDown = true;
//             el.setPointerCapture?.(e.pointerId);
//             startX = lastX = e.clientX;
//             startLeft = el.scrollLeft;
//             lastT = performance.now();
//             vx = 0;
//             el.style.cursor = 'grabbing';
//         };
//         const onMove = (e: PointerEvent) => {
//             if (!isDown) return;
//             el.scrollLeft = startLeft - (e.clientX - startX);
//             const t = performance.now(), dt = t - lastT;
//             if (dt > 0) vx = (e.clientX - lastX) / dt; // px/ms
//             lastX = e.clientX; lastT = t;
//         };
//         const onUp = (e: PointerEvent) => {
//             if (!isDown) return;
//             isDown = false;
//             el.releasePointerCapture?.(e.pointerId);
//             el.style.cursor = '';
//             let v = -vx * 1000; // px/s
//             const decay = 0.95;
//             const step = () => {
//                 if (Math.abs(v) < 5) return cancelAnimationFrame(raf);
//                 el.scrollLeft += v / 60;
//                 v *= decay;
//                 raf = requestAnimationFrame(step);
//             };
//             raf = requestAnimationFrame(step);
//         };

//         el.addEventListener('pointerdown', onDown);
//         el.addEventListener('pointermove', onMove);
//         window.addEventListener('pointerup', onUp);

//         el.querySelectorAll('img').forEach((i) => i.setAttribute('draggable', 'false'));
//         el.style.userSelect = 'none';

//         return () => {
//             el.removeEventListener('pointerdown', onDown);
//             el.removeEventListener('pointermove', onMove);
//             window.removeEventListener('pointerup', onUp);
//             cancelAnimationFrame(raf);
//         };
//     }, []);
//     return ref;
// }

// const TermOption = ({ v, sel, on }: { v: BillingTerm; sel: boolean; on: (v: BillingTerm) => void }) => {
//     const { label, saving } = TERM_META[v];
//     return (
//         <button
//             type="button"
//             role="tab"
//             aria-selected={sel}
//             onClick={() => on(v)}
//             className={[
//                 'relative mx-1.5 flex h-[35px] w-[111px] items-center justify-center rounded-full font-semibold transition-all lg:h-[53px] lg:w-[237px]',
//                 sel ? 'bg-white text-[#303542] shadow-sm' : 'text-[#7B7F89] hover:text-[#303542]',
//             ].join(' ')}
//         >
//             <span>{label}</span>
//             {saving && <span className="ml-1 hidden rounded-full bg-[#FEE4D6] px-2 py-0.5 text-sm font-medium text-[#F24822] md:flex">{saving}</span>}
//         </button>
//     );
// };

// export function PlansPricing() {
//     const [term, setTerm] = useState<BillingTerm>('QTR');
//     const scrollerRef = useDragScroll<HTMLDivElement>();

//     return (
//         <section className="isolate mt-6 flex items-center justify-center overflow-visible px-0 lg:mt-16">
//             <div className="w-screen overflow-visible">
//                 {/* Header */}
//                 <header className="relative z-10 mx-auto mb-6 px-4 md:mb-10 md:text-center">
//                     <div className="mx-auto w-[830px] max-w-full">
//                         <h1 className="mb-3 text-2xl font-bold text-[#303542] sm:text-4xl text-center">Plans & Pricing</h1>
//                         <p className="text-base text-[#303542] lg:text-xl text-center">
//                             จัดการแชทได้ทุกช่องทาง สร้างความประทับใจให้ลูกค้าอย่างต่อเนื่อง เพิ่มโอกาสการขายได้ตลอด 24 ชั่วโมง
//                         </p>
//                     </div>

//                     {/* Term switch */}
//                     <div
//                         className="mx-auto mt-6 flex h-[47px] w-[345px] items-center justify-center gap-2 rounded-full border border-[#EEE] bg-[#F6F6F6] text-sm text-nowrap lg:h-[65px] lg:w-[724px] lg:text-2xl"
//                         role="tablist"
//                         aria-label="เลือกรอบบิล"
//                     >
//                         {(['QTR', 'HALF', 'YEAR'] as BillingTerm[]).map((v) => (
//                             <TermOption key={v} v={v} sel={term === v} on={setTerm} />
//                         ))}
//                     </div>
//                 </header>

//                 <div
//                     ref={scrollerRef}
//                     className={[
//                         'relative z-20 w-screen mx-auto flex items-center justify-center',
//                         'snap-x snap-mandatory snap-always',
//                         'overflow-x-auto overflow-y-visible',
//                         'touch-pan-x px-4 pt-2 pb-4',
//                         '[-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden',
//                         'cursor-grab active:cursor-grabbing',
//                     ].join(' ')}
//                     aria-label="เลื่อนดูแพ็กเกจ"
//                 >
//                     <div className="flex w-max gap-4 md:gap-6">
//                         {PLANS.map((p) => {
//                             const showPrice = typeof p.baseMonthly === 'number';
//                             const price = showPrice ? priceFor(p.baseMonthly!, term) : null;

//                             return (
//                                 <article
//                                     key={p.name}
//                                     className="group relative grid h-[556px] w-[280px] grid-rows-[auto_auto_auto_auto_1fr_auto_auto] rounded-2xl bg-white px-6 pt-6 shadow-sm ring-1 ring-black/5 hover:bg-[#F24822] hover:text-white lg:h-[581px] lg:w-[315px] snap-start"
//                                 >
//                                     <div className="flex min-h-[44px] items-start justify-between">
//                                         <h3 className="text-4xl font-bold leading-tight">{p.name}</h3>
//                                         {p.badge && (
//                                             <div className="h-6 min-w-[105px] rounded-full bg-[#F24822] px-3 py-1 text-center text-xs font-medium text-white shadow group-hover:bg-white group-hover:text-[#F24822]">
//                                                 {p.badge}
//                                             </div>
//                                         )}
//                                     </div>

//                                     {p.description && (
//                                         <p className="h-[63px] w-[232px] text-base lg:h-[69px] lg:w-[267px] lg:text-lg">{p.description}</p>
//                                     )}

//                                     <div className="flex min-h-[69px] items-end">
//                                         {p.name === 'Free' ? (
//                                             <div className="text-4xl font-bold text-[#F24822] group-hover:text-white">
//                                                 ฟรี <span className="ml-2 text-base font-medium text-zinc-500 group-hover:text-white">1 เดือน</span>
//                                             </div>
//                                         ) : showPrice && price ? (
//                                             <div className="text-[#F24822] group-hover:text-white">
//                                                 <div className="text-2xl font-bold lg:text-4xl">
//                                                     {baht.format(price.perMonth)}
//                                                     <span className="ml-2 text-base font-medium text-zinc-500 group-hover:text-white">/1 เดือน</span>
//                                                 </div>
//                                             </div>
//                                         ) : null}
//                                     </div>

//                                     <div className="row-start-4">
//                                         <button
//                                             className="flex h-9 w-[232px] items-center justify-center rounded-lg bg-[#F24822] text-white group-hover:bg-[#FEE4D6] group-hover:text-[#F24822] lg:w-[267px]"
//                                             aria-label={p.buttonText}
//                                         >
//                                             {p.buttonText}
//                                         </button>
//                                     </div>

//                                     <div>
//                                         <h4 className="mt-3 text-xl font-semibold text-[#303542] group-hover:text-white">ฟีเจอร์ที่ได้</h4>
//                                         <div className="my-1 h-px w-full bg-[#E7E7E7]" />
//                                         <ul className="space-y-1">
//                                             {p.features.map((f, i) => (
//                                                 <li key={i} className="flex items-start gap-2">
//                                                     <Check className="h-4.5 w-4.5 flex-shrink-0 text-[#F24822] group-hover:text-white" />
//                                                     <span className="text-sm text-zinc-700 group-hover:text-white lg:text-base">{f}</span>
//                                                 </li>
//                                             ))}
//                                         </ul>

//                                         {p.socialIcons.length > 0 && (
//                                             <div className="mt-2 flex items-center gap-2">
//                                                 <Check className="h-4.5 w-4.5 text-[#F24822] group-hover:text-white" />
//                                                 <div className="-ml-1 flex items-center -space-x-1 lg:-space-x-2">
//                                                     {p.socialIcons.map((s, idx) => (
//                                                         <SocialIcon key={`${p.name}-${s}-${idx}`} type={s} />
//                                                     ))}
//                                                 </div>
//                                             </div>
//                                         )}

//                                         {p.extraFeature && (
//                                             <div className="mt-1 ml-8 text-sm text-[#303542] group-hover:text-white">{p.extraFeature}</div>
//                                         )}
//                                     </div>
//                                 </article>
//                             );
//                         })}
//                     </div>
//                 </div>
//             </div>
//         </section>
//     );
// }

import React from 'react';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Check } from 'lucide-react';
import Image from 'next/image';

const ICON_SRC = {
    facebook: '/images/icon/facebook_icon.png',
    instagram: '/images/icon/instagram_icon.png',
    tiktok: '/images/icon/tiktok_icon.png',
    line: '/images/icon/line_icon.png',
    shopee: '/images/icon/shopee_icon.png',
    telegram: '/images/icon/telegram_icon.png',
    whatsapp: '/images/icon/whatsapp_icon.png',
    wechat: '/images/icon/wechat_icon.png',
    lazada: '/images/icon/lazada_icon.png',
};

const SocialIcon = ({ type }: { type: keyof typeof ICON_SRC }) => (
    <span className="z-10 flex items-center justify-center rounded-full group-hover:border-[#F24822]" title={type} aria-label={type}>
        <Image src={ICON_SRC[type]} alt={type} width={26} height={26} className="rounded-full bg-white object-contain group-hover:bg-[#FEE4D6]" />
    </span>
);

export function PlansPricing() {
    const PLANS: {
        name: string;
        price: { [key: string]: string };
        period: string;
        buttonText: string;
        buttonVariant: 'primary' | 'secondary' | 'outline';
        badge?: string;
        features: string[];
        socialIcons: (keyof typeof ICON_SRC)[];
        description: string;
        extraFeature?: string;
    }[] = [
        {
            name: 'Free',
            price: { '3_month': 'ฟรี', '6_month': 'ฟรี', '12_month': 'ฟรี' },
            period: '1 เดือน',
            buttonText: 'ติดต่อเรา',
            buttonVariant: 'primary',
            features: ['บรอดแคสต์', 'แดชบอร์ดวิเคราะห์ข้อมูล', 'รองรับทุกหน้าจอ คอมพิวเตอร์, ไอแพด, มือถือ'],
            socialIcons: ['facebook', 'line', 'tiktok'],
            description: 'สำหรับธุรกิจเริ่มต้น อยากทดลองใช้งานฟรีเบื้องต้น',
        },
        {
            name: 'Basic',
            price: { '3_month': '2,500', '6_month': '5,000', '12_month': '7,500' },
            period: '/เดือน',
            buttonText: 'ดูฟีเจอร์',
            buttonVariant: 'primary',
            features: ['บรอดแคสต์', 'แดชบอร์ดวิเคราะห์ข้อมูล', 'บอชช่วยตอบแชต', 'รองรับทุกหน้าจอ คอมพิวเตอร์, ไอแพด, มือถือ'],
            socialIcons: ['facebook', 'instagram', 'line', 'tiktok'],
            description: 'สำหรับธุรกิจขนาดเล็กที่ต้องการระบบแชททั้งทีมในแผนเดียว',
        },
        {
            name: 'Pro',
            price: { '3_month': '4,000', '6_month': '8,000', '12_month': '12,000' },
            period: '/เดือน',
            buttonText: 'ดูฟีเจอร์',
            buttonVariant: 'primary',
            features: ['บรอดแคสต์', 'แดชบอร์ดวิเคราะห์ข้อมูล', 'บอชช่วยตอบแชต', 'ตั้งค่าดาวนเชทอัตโนมัติแบบ Flow Builder', 'รองรับทุกหน้าจอ คอมพิวเตอร์, ไอแพด, มือถือ'],
            socialIcons: ['facebook', 'instagram', 'tiktok', 'line', 'wechat', 'telegram'],
            description: 'สำหรับทีมที่กำลังเติบโตซึ่งต้องการระบบอัตโนมัติและข้อมูลเชิงลึกเพื่อเพิ่มประสิทธิภาพในการให้บริการ',
        },
        {
            name: 'Ultra',
            price: { '3_month': '5,000', '6_month': '10,000', '12_month': '15,000' },
            period: '/เดือน',
            buttonText: 'ดูฟีเจอร์',
            buttonVariant: 'outline',
            badge: 'รวมทุกฟีเจอร์',
            features: [
                'บรอดแคสต์',
                'แดชบอร์ดวิเคราะห์ข้อมูล',
                'บอชช่วยตอบแชต',
                'ตั้งค่าดาวนเชทอัตโนมัติแบบ Flow Builder',
                'AI ช่วยตอบ',
                'รองรับทุกหน้าจอ คอมพิวเตอร์, ไอแพด, มือถือ',
            ],
            socialIcons: ['facebook', 'instagram', 'tiktok', 'line', 'wechat', 'telegram'],
            extraFeature: '+ Website Live Chat',
            description: 'สำหรับธุรกิจที่มองหาแชทบอทเก่งๆ และดำเนินการสนทนากับลูกค้าผ่านอัตโนมัติอย่างเต็มรูปแบบด้วย AI',
        },
        {
            name: 'Enterprise',
            price: { '3_month': '', '6_month': '', '12_month': '' },
            period: '',
            buttonText: 'ติดต่อเรา',
            buttonVariant: 'primary',
            features: [
                'ทุกฟีเจอร์',
                'จำนวนแชนแนลไม่จำกัดตามความต้องการ',
                'มีทีมคอยดูแลโดยเฉพาะ',
                'ตั้งค่าดาวนเชทอัตโนมัติแบบ Flow Builder ขั้นสูง',
                'รองรับทุกหน้าจอ คอมพิวเตอร์, ไอแพด, มือถือ',
                'มีการแจ้งเตือนตั้งค่าได้',
            ],
            socialIcons: ['facebook', 'instagram', 'tiktok', 'line', 'wechat', 'telegram', 'shopee', 'lazada'],
            extraFeature: '+ Website Live Chat',
            description: 'สำหรับธุรกิจที่มองหาแชทบอทเก่งๆ และดำเนินการสนทนากับลูกค้าผ่านอัตโนมัติอย่างเต็มรูปแบบด้วย AI',
        },
    ];
    return (
        <div className="flex flex-col items-center justify-center gap-6 px-6 py-16">
            <div className="container mx-auto flex flex-col items-center justify-center gap-3 max-lg:text-center">
                <p className="text-2xl font-bold text-[#212121] lg:text-4xl">Plans & Pricing</p>
                <span className="text-base text-[#736862] lg:text-xl">จัดการแชทได้ทุกช่องทาง สร้างความประทับใจให้ลูกค้าอย่างต่อเนื่อง เพิ่มโอกาสการขายได้ตลอด 24 ชั่วโมง</span>
            </div>
            <div>
                <Tabs defaultValue="3_month" className="items-center justify-center">
                    <TabsList className="h-auto w-[345px] max-w-[724px] gap-2 rounded-full p-1.5 lg:w-full [&_button]:h-[35px] [&_button]:rounded-full [&_button]:text-[16px] [&_button]:font-semibold [&_button]:text-[#7B7F89] [&_button]:!shadow-none lg:[&_button]:h-[53px] lg:[&_button]:text-[24px] [&_button[data-state=active]]:text-[#303542]">
                        <TabsTrigger value="3_month">3 เดือน</TabsTrigger>
                        <TabsTrigger value="6_month">
                            6 เดือน <span className="rounded-full bg-[#FEE4D6] px-2 py-1 text-[14px] font-normal text-[#F24822] max-lg:hidden">ประหยัด 5%</span>
                        </TabsTrigger>
                        <TabsTrigger value="12_month">
                            รายปี <span className="rounded-full bg-[#FEE4D6] px-2 py-1 text-[14px] font-normal text-[#F24822] max-lg:hidden">ประหยัด 20%</span>
                        </TabsTrigger>
                    </TabsList>
                    {['3_month', '6_month', '12_month'].map((tab) => (
                        <TabsContent key={tab} value={tab}>
                            <div className="flex max-w-dvw justify-start overflow-x-auto py-6 no-scrollbar">
                                <div className="flex gap-6 px-6">
                                    {PLANS.map((plan, i) => (
                                        <div
                                            key={i}
                                            className="group flex min-h-144 w-75 flex-col gap-6 rounded-[20px] p-6 shadow-[0_0_10px_0_rgba(0,0,0,0.10),0_0_30px_0_rgba(0,0,0,0.04)] hover:bg-[#F24822]"
                                        >
                                            <div className="flex min-h-[217px] flex-col justify-between">
                                                <div>
                                                    <div className="flex justify-between">
                                                        <p className="text-[32px] font-bold text-[#303542] group-hover:text-white">{plan.name}</p>
                                                        {plan.badge && (
                                                            <div className="h-fit rounded-full bg-[#FEE4D6] px-2 py-1 text-sm font-semibold text-[#F24822]">{plan.badge}</div>
                                                        )}
                                                    </div>
                                                    <div className="min-h-[72px] text-lg leading-[23.4px] text-[#303542B2] group-hover:text-white">{plan.description}</div>
                                                </div>
                                                <div>
                                                    <div className="flex items-center gap-3">
                                                        <p className="text-[32px] font-bold text-[#F24822] group-hover:text-white">{plan.price[tab]}</p>
                                                        <span className="text-[20px] font-medium text-[#5E6475] group-hover:text-white">{plan.period}</span>
                                                    </div>
                                                    <Button className="w-full bg-[#F24822] group-hover:bg-[#FEE4D6] group-hover:text-[#F24822] hover:bg-[#FEE4D6]">
                                                        ติดต่อเรา
                                                    </Button>
                                                </div>
                                            </div>
                                            <div className="flex flex-col gap-2">
                                                <div className="divide-y divide-[#E7E7E7]">
                                                    <p className="pb-2 text-[20px] font-semibold text-[#303542] group-hover:text-white">ฟีเจอร์ที่ได้</p>
                                                    <div className="mt-2">
                                                        {plan.features.map((feature) => (
                                                            <div key={feature} className="flex items-center gap-2">
                                                                <Check className="h-4.5 w-4.5 flex-shrink-0 text-[#F24822] group-hover:text-white" />
                                                                <span className="text-sm text-zinc-700 group-hover:text-white lg:text-base">{feature}</span>
                                                            </div>
                                                        ))}
                                                    </div>
                                                </div>
                                                <div className="flex items-start gap-2">
                                                    <Check className="mt-0.5 h-4.5 w-4.5 flex-shrink-0 text-[#F24822] group-hover:text-white" />
                                                    <div>
                                                        <div className="-ml-1 flex items-center -space-x-1 lg:-space-x-2">
                                                            {plan.socialIcons.map((support) => (
                                                                <SocialIcon key={support} type={support.toLowerCase() as keyof typeof ICON_SRC} />
                                                            ))}
                                                        </div>
                                                        {plan.extraFeature && <span className="text-sm text-[#303542] group-hover:text-white">+ Website Live Chat</span>}
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </TabsContent>
                    ))}
                </Tabs>
            </div>
        </div>
    );
}
