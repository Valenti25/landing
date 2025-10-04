'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';

type CardItem = { h: string; p: string };
type Card = { title: string; desc: string; items: CardItem[]; iconSrc: string };

const CARDS: Card[] = [
    {
        title: 'บริษัทขนาดเล็ก',
        desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam dignissim metus id odio suscipit.',
        items: [
            { h: 'ระบบที่ช่วยเหลือ', p: 'รายละเอียดระบบช่วยยอดใจ' },
            { h: 'ระบบที่ช่วยเหลือ', p: 'รายละเอียดระบบช่วยยอดใจ' },
        ],
        iconSrc: '/images/user.png',
    },
    {
        title: 'บริษัทขนาดกลาง',
        desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam dignissim metus id odio suscipit.',
        items: [
            { h: 'ระบบที่ช่วยเหลือ', p: 'รายละเอียดระบบช่วยยอดใจ' },
            { h: 'ระบบที่ช่วยเหลือ', p: 'รายละเอียดระบบช่วยยอดใจ' },
        ],
        iconSrc: '/images/user.png',
    },
    {
        title: 'บริษัทขนาดใหญ่',
        desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam dignissim metus id odio suscipit.',
        items: [
            { h: 'ระบบที่ช่วยเหลือ', p: 'รายละเอียดระบบช่วยยอดใจ' },
            { h: 'ระบบที่ช่วยเหลือ', p: 'รายละเอียดระบบช่วยยอดใจ' },
        ],
        iconSrc: '/images/user.png',
    },
];

export function FeatureDetailsSection() {
    const viewportRef = useRef<HTMLDivElement | null>(null);
    const contentRef = useRef<HTMLDivElement | null>(null);

    const [viewportW, setViewportW] = useState(0);
    const [contentW, setContentW] = useState(0);
    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
        const mq = window.matchMedia('(min-width: 1024px)'); // lg
        const update = () => setIsMobile(!mq.matches);
        update();
        mq.addEventListener('change', update);
        return () => mq.removeEventListener('change', update);
    }, []);

    useEffect(() => {
        const updateSizes = () => {
            if (viewportRef.current) setViewportW(viewportRef.current.clientWidth);
            if (contentRef.current) setContentW(contentRef.current.scrollWidth);
        };

        updateSizes();

        const ro1 = new ResizeObserver(updateSizes);
        const ro2 = new ResizeObserver(updateSizes);
        if (viewportRef.current) ro1.observe(viewportRef.current);
        if (contentRef.current) ro2.observe(contentRef.current);

        window.addEventListener('resize', updateSizes);
        return () => {
            ro1.disconnect();
            ro2.disconnect();
            window.removeEventListener('resize', updateSizes);
        };
    }, []);

    // คำนวณขอบเขตการลาก (ซ้ายเป็นค่าลบ)
    const leftBound = Math.min(0, viewportW - contentW);
    const dragConstraints = { left: leftBound, right: 0 };

    return (
        <section className="isolate overflow-visible lg:bg-[#FFF7F3]">
            <div className="container mx-auto min-h-[503px] overflow-visible px-6 lg:min-h-[637px] lg:px-8">
                <header className="py-9">
                    <div className="mb-3.5 justify-between gap-2 lg:flex lg:items-center">
                        <div className="mt-6 flex flex-col items-start gap-1 text-2xl font-bold text-[#212121] lg:flex-row lg:items-center lg:gap-2 lg:text-4xl lg:whitespace-nowrap">
                            <span className="text-[#F24822] lg:mr-2">Inblox</span>
                            <span>เหมาะกับทุกองค์กร</span>
                        </div>
                        <Button className="hidden h-[36px] w-[154px] bg-[#FEE4D6] text-sm font-medium text-[#F24822] lg:inline-flex">
                            รายละเอียดฟีเจอร์ →
                        </Button>
                    </div>
                    <p className="text-base text-[#736862] lg:text-xl">
                        สร้างความประทับใจให้ลูกค้าอย่างต่อเนื่อง เพิ่มโอกาสการขายได้ตลอด 24 ชั่วโมง
                    </p>
                </header>

                <div className="relative z-10 -mx-6 lg:mx-0">
                    <div
                        ref={viewportRef}
                        className="px-6 pt-2 overflow-hidden lg:overflow-visible lg:px-0 lg:pt-0"
                        role="region"
                        aria-label="Feature cards horizontal scroller"
                    >
                        <motion.div
                            ref={contentRef}
                            className={[
                                'flex w-max gap-5',
                                'lg:w-full lg:justify-between lg:gap-5',
                                isMobile ? 'cursor-grab active:cursor-grabbing' : '',
                            ].join(' ')}
                            style={{
                                touchAction: isMobile ? ('pan-y' as React.CSSProperties['touchAction']) : undefined,
                            }}
                            drag={isMobile ? 'x' : false}
                            dragConstraints={isMobile ? dragConstraints : undefined}
                            dragElastic={0.08}
                            dragMomentum={true}
                            whileTap={{ cursor: 'grabbing' }}
                        >
                            {CARDS.map((card, idx) => (
                                <div
                                    key={idx}
                                    className="h-[275px] w-[345px] shrink-0 lg:h-[388px] lg:w-[419px] lg:shrink"
                                >
                                    <article className="rounded-3xl bg-white p-6 shadow-[0_0_10px_0_rgba(0,0,0,0.10),_0_0_30px_0_rgba(0,0,0,0.04)]">
                                        <div className="mb-4 flex lg:mb-0 lg:block items-start">
                                            <div className="mr-4 flex h-[50px] w-[50px] shrink-0 items-center justify-center rounded-lg bg-[#FEE4D6] lg:mx-0 lg:h-[64px] lg:w-[64px]">
                                                <Image
                                                    src={card.iconSrc}
                                                    alt=""
                                                    width={27}
                                                    height={27}
                                                    className="lg:h-[35px] lg:w-[35px]"
                                                    priority
                                                />
                                            </div>

                                            <div>
                                                <h3 className="mb-1 text-base font-bold text-[#303542] lg:mt-3.5 lg:mb-2 lg:text-2xl">
                                                    {card.title}
                                                </h3>
                                                <p className="text-sm text-[#303542] lg:text-lg">{card.desc}</p>
                                            </div>
                                        </div>

                                        <div>
                                            {card.items.map((it, i) => (
                                                <div key={i}>
                                                    <h4 className="mt-3 text-sm font-semibold text-[#303542] lg:text-xl">
                                                        {it.h}
                                                    </h4>
                                                    <p className="text-sm text-[#303542] lg:text-base">{it.p}</p>
                                                    {i < card.items.length - 1 && (
                                                        <div className="my-2 h-px w-full bg-[#E7E7E7]" />
                                                    )}
                                                </div>
                                            ))}
                                        </div>
                                    </article>
                                </div>
                            ))}
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
}