"use client";

import Image from "next/image";
import * as React from "react";

interface CardContentProps {
    iconSrc: string;
    title: string;
    description: string;
}

function CardContent({ iconSrc, title, description }: CardContentProps) {
    return (
        <div className="w-full rounded-xl p-3 sm:p-4 flex items-start gap-6 sm:gap-4 shadow-[0_0_30px_0_rgba(0,0,0,0.08)] hover:shadow-[0_0_40px_0_rgba(0,0,0,0.12)] transition-shadow">
            <div className="shrink-0 p-2 sm:p-3 bg-[#FEE4D6] rounded-xl">
                <Image
                    src={iconSrc}
                    alt={`${title} icon`}
                    width={36}
                    height={36}
                    sizes="(min-width:640px) 36px, 28px"
                    className="h-7 w-7 sm:h-9 sm:w-9"
                />
            </div>

            <div className="min-w-0">
                <h3 className="text-base md:text-2xl font-bold leading-tight">{title}</h3>
                <p className="mt-1.5 sm:mt-2 text-sm md:text-base text-[#303542]">
                    {description}
                </p>
            </div>
        </div>
    );
}

export default function Feature1() {
    return (
        <section className="w-full px-4 sm:px-6">
            <div className="mx-auto w-full max-w-[596px]">
                {/* Title row */}
                <div className="flex items-center gap-3 sm:gap-4">
                    <div className="shrink-0 p-2.5 sm:p-3 bg-[#FEE4D6] rounded-xl">
                        <Image
                            src="/svgs/chat-more.svg"
                            alt="Chat More"
                            width={32}
                            height={32}
                            sizes="(min-width:640px) 32px, 24px"
                            className="h-6 w-6 sm:h-8 sm:w-8"
                        />
                    </div>
                    <h2 className="text-2xl md:text-4xl text-[#F24822] font-bold">
                        ฟีเจอร์รวมแชท
                    </h2>
                </div>

                <p className="mt-2 text-sm md:text-base text-[#303542]">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam dignissim metus id odio suscipi
                </p>

                <h3 className="mt-6 text-base md:text-2xl font-bold">สรุปจุดเด่นของฟีเจอร์</h3>
                
                <div className="mt-3 grid grid-cols-1 sm:flex sm:flex-col gap-3 sm:gap-4">
                    <CardContent
                        iconSrc="/svgs/chat-more.svg"
                        title="รวมแชททุกช่องทาง"
                        description="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam dignissim metus id odio suscipit, a eleifend lectus facilisis."
                    />
                    <CardContent
                        iconSrc="/svgs/chat-more.svg"
                        title="ตอบแชทได้ทันที"
                        description="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam dignissim metus id odio suscipit, a eleifend lectus facilisis."
                    />
                </div>
            </div>
        </section>
    );
}
