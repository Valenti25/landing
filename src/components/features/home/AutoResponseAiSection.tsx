'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from '@/components/ui/accordion';

export function AutoResponseAiSection() {
    const [openA1, setOpenA1] = useState<string | undefined>(undefined);
    const [openA2, setOpenA2] = useState<string | undefined>(undefined);

    const IMG_A1: Record<string, string> = {
        default: '/images/detailfeature-1.png',
        'item-1': '/images/detailfeature-1.png',
        'item-2': '/images/Detail-2.png',
    };

    const IMG_A2: Record<string, string> = {
        default: '/images/Detail-2.png',
        'item-1': '/images/Detail-2.png',
        'item-2': '/images/detailfeature-1.png',
    };

    return (
        <section className="container mx-auto min-h-[849px] lg:min-h-[492px]">
            {/* กลุ่มที่ 1 (รูปซ้าย) */}
            <div className="flex flex-col-reverse items-center justify-center gap-x-[127px] md:flex-row">
                <div className="mt-16 shrink-0">
                    <Image src={IMG_A1[openA1 ?? 'default'] ?? IMG_A1.default} width={345} height={279} alt="ภาพประกอบฟีเจอร์" priority className="lg:h-[402px] lg:w-[522px]" />
                </div>

                <div className="h-[350px] w-[345px] lg:h-[361px] lg:w-[611px]">
                    <div className="md:items-center">
                        <span className="mt-7.5 inline-flex h-[48px] w-[48px] items-center justify-center rounded-lg bg-[#FEE4D6] md:mb-0 lg:h-[64px] lg:w-[64px]">
                            <Image src="/images/chat.png" width={27} height={27} className="lg:h-[35px] lg:w-[35px]" alt="" />
                        </span>
                        <h2 className="my-3 text-2xl leading-tight font-semibold md:text-4xl">Detail Feature #1</h2>
                    </div>

                    <p className="py-2 text-base text-[#303542] lg:text-xl">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam dignissim metus id odio suscipi.</p>

                    <Accordion type="single" collapsible className="w-full" onValueChange={(v) => setOpenA1(v || undefined)}>
                        {/* ITEM 1 */}
                        <AccordionItem value="item-1" className="overflow-hidden border-none rounded-xl">
                            <AccordionTrigger className="flex items-center gap-2 px-4 py-3 text-left transition-colors hover:bg-[#FFF1EE]/60 hover:no-underline focus:no-underline data-[state=open]:bg-[#FFF1EE] data-[state=open]:text-[#F24822] [&>svg:first-child]:stroke-[3] [&>svg:first-child]:text-[#F24822] data-[state=open]:[&>svg:first-child]:text-[#F24822] [&>svg:last-child]:ml-auto data-[state=open]:[&>svg:last-child]:text-[#F24822]">
                                <Image src="/svg/users.svg" width={19} height={17} alt="" />
                                <span>Benefit of Feature</span>
                            </AccordionTrigger>

                            <AccordionContent className="bg-white px-4 py-4 text-sm text-zinc-900">
                                (Detail of Benefit) Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam dignissim metus id odio suscipi.
                            </AccordionContent>
                        </AccordionItem>

                        {/* ITEM 2 */}
                        <AccordionItem value="item-2" className="rounded-xl">
                            <AccordionTrigger className="flex items-center gap-2 px-4 py-3 text-left transition-colors hover:bg-[#FFF1EE]/60 hover:no-underline focus:no-underline data-[state=open]:bg-[#FFF1EE] data-[state=open]:text-[#F24822] [&>svg:first-child]:stroke-[3] [&>svg:first-child]:text-[#F24822] data-[state=open]:[&>svg:first-child]:text-[#F24822] [&>svg:last-child]:ml-auto data-[state=open]:[&>svg:last-child]:text-[#F24822]">
                                <Image src="/svg/users.svg" width={19} height={17} alt="" />
                                <span>ตั้งค่าได้แค่ไหน?</span>
                            </AccordionTrigger>

                            <AccordionContent className="bg-white px-4 py-4 text-zinc-900">
                                (Detail of Benefit) Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam dignissim metus id odio suscipi.
                            </AccordionContent>
                        </AccordionItem>
                    </Accordion>
                </div>
            </div>

            {/* กลุ่มที่ 2 (รูปขวา) */}
            <div className="flex flex-col items-center justify-center gap-x-[127px] md:flex-row">
                <div className="h-[350px] w-[345px] lg:h-[361px] lg:w-[611px]">
                    <div className="mt-12 md:items-center">
                        <span className="mb-3 inline-flex h-[48px] w-[48px] items-center justify-center rounded-lg bg-[#FEE4D6] md:mb-0 lg:h-[64px] lg:w-[64px]">
                            <Image src="/images/chat.png" width={27} height={27} className="lg:h-[35px] lg:w-[35px]" alt="" />
                        </span>
                        <h2 className="my-3 text-2xl leading-tight font-semibold md:text-4xl">Detail Feature #2</h2>
                    </div>

                    <p className="mb-6 text-base text-[#303542]">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam dignissim metus id odio suscipi.</p>

                    <Accordion type="single" collapsible className="w-full" onValueChange={(v) => setOpenA2(v || undefined)}>
                        <AccordionItem value="item-1" className="overflow-hidden rounded-xl border-none">
                            <AccordionTrigger className="flex items-center gap-2 px-4 py-3 text-left transition-colors hover:bg-[#FFF1EE]/60 hover:no-underline focus:no-underline data-[state=open]:bg-[#FFF1EE] data-[state=open]:text-[#F24822] [&>svg:first-child]:stroke-[3] [&>svg:first-child]:text-[#F24822] data-[state=open]:[&>svg:first-child]:text-[#F24822] [&>svg:last-child]:ml-auto data-[state=open]:[&>svg:last-child]:text-[#F24822]">
                                <Image src="/svg/users.svg" width={19} height={17} alt="" />
                                <span>Benefit of Feature</span>
                            </AccordionTrigger>

                            <AccordionContent className="bg-white px-4 py-4 text-zinc-900">
                                (Detail of Benefit) Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam dignissim metus id odio suscipi.
                            </AccordionContent>
                        </AccordionItem>

                        {/* ITEM 2 */}
                        <AccordionItem value="item-2" className="overflow-hidden rounded-xl">
                            <AccordionTrigger className="flex items-center gap-2 px-4 py-3 text-left transition-colors hover:bg-[#FFF1EE]/60 hover:no-underline focus:no-underline data-[state=open]:bg-[#FFF1EE] data-[state=open]:text-[#F24822] [&>svg:first-child]:stroke-[3] [&>svg:first-child]:text-[#F24822] data-[state=open]:[&>svg:first-child]:text-[#F24822] [&>svg:last-child]:ml-auto data-[state=open]:[&>svg:last-child]:text-[#F24822]">
                                <Image src="/svg/users.svg" width={19} height={17} alt="" />
                                <span>ตั้งค่าได้แค่ไหน?</span>
                            </AccordionTrigger>

                            <AccordionContent className="bg-white px-4 py-4 text-zinc-900">
                                (Detail of Benefit) Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam dignissim metus id odio suscipi.
                            </AccordionContent>
                        </AccordionItem>
                    </Accordion>
                </div>

                <div className="mt-25.5 shrink-0 md:mt-16">
                    <Image src={IMG_A2[openA2 ?? 'default'] ?? IMG_A2.default} width={345} height={279} alt="ภาพประกอบฟีเจอร์" priority className="lg:h-[402px] lg:w-[522px]" />
                </div>
            </div>
        </section>
    );
}
