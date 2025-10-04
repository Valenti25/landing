'use client';

import React from 'react';
import Image from 'next/image';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import Typewriter from 'typewriter-effect';
import { motion } from 'framer-motion';

const BannerAnimation = ({ className, style }: { className?: string; style?: React.CSSProperties }) => {
    return (
        <div className={cn('relative flex h-[437px] w-full max-w-[703px] items-center justify-center', className)} style={style}>
            <div className="absolute top-[52px] left-[80px] overflow-hidden rounded-[8px] shadow-[0_0_10px_0_rgba(0,0,0,0.10),_0_0_30px_0_rgba(0,0,0,0.04)]">
                <Image src="/images/base-bg.png" alt="" width={583} height={376} className="h-[376px] w-[583px]" />
            </div>
            <motion.div
                className="absolute top-[32px] left-[80px] shadow-[0_0_10px_0_rgba(0,0,0,0.10),_0_0_30px_0_rgba(0,0,0,0.04)]"
                initial={{ scale: 0, y: 0 }}
                animate={{ scale: 1, y: [0, -10, 0] }}
                transition={{
                    scale: { duration: 0.6, ease: 'easeOut' },
                    y: {
                        duration: 2.4,
                        ease: 'easeInOut',
                        repeat: Infinity,
                        repeatType: 'loop',
                        delay: 0.25,
                    },
                }}
            >
                <Image src="/images/top-left.png" alt="" width={160} height={125} />
            </motion.div>

            <motion.div
                className="absolute top-[0px] right-[13px] shadow-[0_0_10px_0_rgba(0,0,0,0.10),_0_0_30px_0_rgba(0,0,0,0.04)]"
                initial={{ scale: 0 }}
                animate={{ scale: 1, y: [0, -10, 0] }}
                transition={{
                    scale: { duration: 0.6, ease: 'easeOut' },
                    y: {
                        duration: 2.4,
                        ease: 'easeInOut',
                        repeat: Infinity,
                        repeatType: 'loop',
                        delay: 0.5,
                    },
                }}
            >
                <Image src="/images/right-drawer.png" alt="" width={211} height={255} />
            </motion.div>

            <motion.div
                className="absolute bottom-[80px] left-[0px] shadow-[0_0_10px_0_rgba(0,0,0,0.10),_0_0_30px_0_rgba(0,0,0,0.04)]"
                initial={{ scale: 0 }}
                animate={{ scale: 1, y: [0, -10, 0] }}
                transition={{
                    scale: { duration: 0.6, ease: 'easeOut' },
                    y: {
                        duration: 2.4,
                        ease: 'easeInOut',
                        repeat: Infinity,
                        repeatType: 'loop',
                        delay: 0.75,
                    },
                }}
            >
                <Image src="/images/bottom-left.png" alt="" width={356} height={149} />
            </motion.div>
        </div>
    );
};

export function HeroSection() {
    return (
        <div className="flex min-h-116 max-lg:px-6 max-lg:pt-12 max-lg:pb-15 xl:min-h-150">
            <div className="container mx-auto flex flex-1 flex-col-reverse justify-between max-lg:gap-6 lg:flex-row">
                <div className="mx-auto w-full max-w-[350px] bg-white lg:my-auto xl:max-w-[505px]">
                    <div className="flex flex-col gap-3 xl:gap-6">
                        <div className="max-lg:hidden">
                            <Image src="/images/inblox-hero-section.png" height={44} width={132} alt="hero-logo-inblocx" />
                        </div>

                        <div className="flex flex-col gap-6">
                            <div className="flex flex-col gap-3 xl:gap-4">
                                <div className="space-y-2 max-lg:text-center xl:space-y-4">
                                    <div className="text-3xl font-bold text-nowrap text-[#1D100D] xl:text-5xl">ศูนย์กลางการสื่อสารของคุณ</div>
                                    <div className="text-3xl font-bold text-[#1D100D] xl:text-5xl">
                                        <span className="inline-block align-baseline text-[#F24822]" aria-label="inblox typing">
                                            <Typewriter
                                                options={{ loop: true, delay: 85, deleteSpeed: 45, cursor: '|' }}
                                                onInit={(tw) => {
                                                    tw.typeString('inblox').pauseFor(1000).deleteAll().pauseFor(400).typeString('inblox').pauseFor(1200).deleteAll().start();
                                                }}
                                            />
                                        </span>
                                        รวมทุกการแชท
                                    </div>
                                </div>

                                <p className="text-base text-[#736862] max-lg:text-center md:text-start lg:text-lg">
                                    ให้คุณจัดการทุกการสนทนาจาก LINE, Facebook, Instagram, WhatsApp <span className="text-nowrap text-[#F24822]">ในแอปเดียว</span>
                                </p>
                            </div>

                            <div className="flex gap-4 max-lg:flex-col">
                                <Button className="h-[36px] w-full flex-1 cursor-pointer rounded-lg bg-[#F24822] px-14 text-white lg:max-w-[182px]">ติดต่อเรา</Button>
                                <Button className="h-[36px] w-full flex-1 cursor-pointer rounded-lg bg-[#FEE4D6] px-14 text-[#F24822] hover:bg-[#FEE4D6] lg:max-w-[182px]">
                                    ดูฟีเจอร์
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="flex flex-1 justify-center lg:mt-15 lg:justify-end">
                    <BannerAnimation className="hidden xl:block" />
                    <BannerAnimation className="hidden md:block xl:hidden" style={{ zoom: 0.76 }} />
                    <BannerAnimation className="block md:hidden" style={{ zoom: 0.55 }} />
                </div>
            </div>
        </div>
    );
}
