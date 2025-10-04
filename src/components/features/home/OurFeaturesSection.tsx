'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';

type Feature = {
    title: string;
    desc: string;
    iconSrc?: string;
    iconAlt?: string;
};

const FEATURES: Feature[] = [
    { title: 'ลูกค้าตกหล่น', desc: 'สลับแอปไปมาจนตอบไม่ทัน', iconSrc: '/svg/Sad.svg', iconAlt: 'missed' },
    { title: 'ทีมทำงานซ้ำซ้อน', desc: 'ตอบคำถามเดิมๆ เสียเวลาไปทั้งวัน', iconSrc: '/svg/Group.svg', iconAlt: 'team' },
    { title: 'ข้อมูลกระจัดกระจาย', desc: 'ประวัติลูกค้าเก่าหายาก สร้างประสบการณ์ที่ดีไม่ได้', iconSrc: '/svg/Group-1.svg', iconAlt: 'data' },
    { title: 'วัดผลไม่ได้', desc: 'ไม่รู้ว่าแอดมินคนไหนทำงานดี หรือแคมเปญไหนได้ผล', iconSrc: '/svg/Group-2.svg', iconAlt: 'metric' },
];

const PLATFORM_ICONS = [
    { src: '/images/icon/lazada_icon.png', alt: 'Lazada' },
    { src: '/images/icon/shopee_icon.png', alt: 'Shopee' },
    { src: '/images/icon/line_icon.png', alt: 'LINE' },
    { src: '/images/icon/facebook_icon.png', alt: 'Facebook' },
    { src: '/images/icon/tiktok_icon.png', alt: 'TikTok' },
    { src: '/images/icon/instagram_icon.png', alt: 'Instagram' },
];

const rowVariants = {
    hidden: {},
    show: {
        transition: { staggerChildren: 0.12, delayChildren: 0.1 },
    },
} as const;

const chipVariants = {
    hidden: { x: -24, opacity: 0 },
    show: {
        x: 0,
        opacity: 1,
        transition: { duration: 0.5, ease: [0.2, 0.8, 0.2, 1], type: 'tween' },
    },
} as const;

export function OurFeaturesSection({ items = FEATURES }: { items?: Feature[] }) {
    return (
        <section className="relative mx-auto w-full lg:bg-[#FFF7F3]">
            <div className="flex items-center justify-center mx-auto">
                <div className="container mx-auto lg:min-h-[637px] lg:flex min-h-[658px] lg:items-center lg:justify-center">
                    <div className="lg:flex">
                        {/* หัวข้อ */}
                        <div className="mx-6">
                            <motion.div
                                variants={rowVariants}
                                initial="hidden"
                                whileInView="show"
                                viewport={{ once: true, amount: 0.6, margin: '-80px 0px -80px 0px' }}
                                className="mb-4 flex items-center -space-x-3 lg:-space-x-3.5"
                            >
                                {PLATFORM_ICONS.map((ic) => (
                                    <motion.span
                                        key={ic.alt}
                                        variants={chipVariants}
                                        className="relative overflow-hidden rounded-full border-white border-4 lg:border-[#FFF7F3]"
                                        aria-label={ic.alt}
                                        title={ic.alt}
                                    >
                                        <Image src={ic.src} alt={ic.alt} width={28} height={28} className="lg:w-[40px] z-0 bg-[#FFF7F3] lg:h-[40px]" priority />
                                    </motion.span>
                                ))}
                            </motion.div>
                            <div className="h-[58px] w-[345px] xl:h-[218px] xl:w-[527px]">
                                <div className="">
                                    <h3 className="text-2xl lg:text-3xl font-bold text-[#212121] xl:text-4xl">เหนื่อยไหม?</h3>
                                    <p className="mt-1 text-2xl font-bold text-[#F24822] xl:text-4xl">ตอบแชทที่วุ่นวาย ลูกค้าก็หลุดลอย</p>
                                </div>

                                <div className="mt-3 hidden text-xl text-[#736862] lg:block">
                                    <p>จัดการแชทได้ทุกช่องทาง สร้างความประทับใจให้ลูกค้าอย่างต่อเนื่อง เพิ่มโอกาสการขายได้ตลอด 24 ชั่วโมง</p>
                                </div>

                                <div className="mt-6 hidden lg:flex">
                                    <button className="h-[36px] px-4 rounded-lg bg-[#FEE4D6] flex justify-center items-center text-sm font-semibold text-[#F24822]">
                                        <span className='px-2'>ฟีเจอร์ของเรา</span>
                                        <ChevronRight />
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* ขวา การ์ด */}
                        <div className="mt-6 lg:mx-6 flex justify-center items-center">
                            <div className="grid grid-cols-2 lg:gap-6 gap-3 w-full h-full">
                                {items.map((f, i) => (
                                    <article key={i} className="rounded-lg bg-white p-4  shadow-[0_0_10px_0_rgba(0,0,0,0.10),_0_0_30px_0_rgba(0,0,0,0.04)]">
                                        <div className="h-full items-start text-left lg:flex lg:items-center gap-4">
                                            <div className="shrink-0">
                                                {f.iconSrc ? (
                                                    <Image src={f.iconSrc} width={36} height={36} className='lg:h-[50px] lg:w-[50px]' alt={f.iconAlt ?? f.title} />
                                                ) : (
                                                    <div className="h-[36px] w-[36px] rounded-full bg-[#FEE4D6] lg:h-[50px] lg:w-[50px]" />
                                                )}
                                            </div>
                                            <div>
                                                <h4 className="text-base font-semibold text-[#303542] lg:text-lg">{f.title}</h4>
                                                <p className="mt-1 text-[#736862] text-sm">{f.desc}</p>
                                            </div>
                                        </div>
                                    </article>
                                ))}
                            </div>
                        </div>
                    </div>
                    <div className='mx-6'>
                        <div className="flex mt-6 text-base text-[#736862] lg:hidden">
                            <p>จัดการแชทได้ทุกช่องทาง สร้างความประทับใจให้ลูกค้าอย่างต่อเนื่องเพิ่มโอกาสการขายได้ตลอด 24 ชั่วโมง</p>
                        </div>
                        <div className="flex lg:hidden mt-6">
                            <button className="rounded-lg bg-[#FEE4D6] w-[131px] h-[36px] text-sm font-medium text-[#F24822]">ฟีเจอร์ของเรา</button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
