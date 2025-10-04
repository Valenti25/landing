'use client';

import React from 'react';
import Image from 'next/image';
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from '@/components/ui/accordion';
import { motion, useReducedMotion } from 'framer-motion';

const FAQS = [
    {
        q: 'คำถามที่พบบ่อย #1',
        a: '(Answer) Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam dignissim metus id odio suscipit.',
    },
    { q: 'คำถามที่พบบ่อย #2', a: '(Answer) Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam dignissim metus id odio suscipit.' },

    { q: 'คำถามที่พบบ่อย #3', a: '(Answer) Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam dignissim metus id odio suscipit.' },
];

const PLATFORM_ICONS = [
    { src: '/svg/Ellipse 2.svg', alt: 'Lazada' },
    { src: '/svg/Ellipse 6.svg', alt: 'Shopee' },
    { src: '/svg/Ellipse 7.svg', alt: 'LINE' },
    { src: '/svg/Ellipse 3.svg', alt: 'Facebook' },
    { src: '/svg/Ellipse 4.svg', alt: 'TikTok' },
    { src: '/svg/Ellipse 5.svg', alt: 'Instagram' },
];

/* Motion variants */
const rowVariants = {
    hidden: {},
    show: {
        transition: {
            staggerChildren: 0.12,
            delayChildren: 0.1,
        },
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

export function FAQSection() {
    const reduce = useReducedMotion();

    return (
        <section className="container px-4 mx-auto min-h-[346px] lg:min-h-[403px]">
            {reduce ? (
                <div className="mx-auto mb-4 flex items-center justify-center -space-x-3">
                    {PLATFORM_ICONS.map((ic) => (
                        <span
                            key={ic.alt}
                            className="relative h-[40px] w-[40px] overflow-hidden rounded-full bg-white shadow-[0_2px_8px_rgba(0,0,0,0.08)] ring-1 ring-[#FFF7F3]"
                            aria-label={ic.alt}
                            title={ic.alt}
                        >
                            <Image src={ic.src} alt={ic.alt} fill sizes="40px" className="object-contain" priority />
                        </span>
                    ))}
                </div>
            ) : (
                <motion.div
                    variants={rowVariants}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, amount: 0.6, margin: '-80px 0px -80px 0px' }}
                    className="mx-auto mb-4 flex items-center justify-center -space-x-3"
                >
                    {PLATFORM_ICONS.map((ic) => (
                        <motion.span
                            key={ic.alt}
                            variants={chipVariants}
                            className="relative hidden h-[40px] w-[40px] overflow-hidden rounded-full bg-white shadow-[0_2px_8px_rgba(0,0,0,0.08)]  md:flex"
                            aria-label={ic.alt}
                            title={ic.alt}
                        >
                            <Image src={ic.src} alt={ic.alt} fill sizes="40px" className="object-contain" priority />
                        </motion.span>
                    ))}
                </motion.div>
            )}
            <div className="mx-3 lg:mx-0">
                <Image src="/images/inblox.png" width={132} height={44} alt="" className="md:hidden" />
                <h2 className="my-3 text-2xl font-bold md:text-center lg:mb-4">FAQ คำถามที่พบบ่อย</h2>
                <p className="md:hidden">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam dignissim metus id odio suscipi.</p>
            </div>
            <div className="rounded-xl bg-white">
                <Accordion type="single" collapsible defaultValue="faq-0" className='no-underline'>
                    {FAQS.map((it, i) => (
                        <AccordionItem key={i} value={`faq-${i}`} className="overflow-hidden border-none">
                            <AccordionTrigger className="flex hover:no-underline items-center gap-2 px-4 py-3 text-left text-[15px] font-medium hover:bg-[#FFF1EE]/60 data-[state=open]:bg-[#FFF1EE] data-[state=open]:text-[#F24822] [&>svg:last-child]:ml-auto">
                                <span>{it.q}</span>
                            </AccordionTrigger>

                            <AccordionContent className="bg-white px-4 pt-2 text-sm leading-6 text-[#303542]">{it.a}</AccordionContent>
                        </AccordionItem>
                    ))}
                </Accordion>
            </div>
        </section>
    );
}