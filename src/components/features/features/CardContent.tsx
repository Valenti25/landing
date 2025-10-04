"use client";

import { cn } from "@/lib/utils";
import * as React from "react";

interface CardContentProps {
    imgPosition?: "left" | "right";
    imgSrc: string;
    imgClassName?: string;
    element: React.ReactNode;
    className?: string;
    imgAlt?: string;
}

export default function CardContent({
    imgPosition = "left",
    imgSrc,
    imgClassName,
    element,
    className,
    imgAlt = "Card image",
}: CardContentProps) {
    const isLeft = imgPosition === "left";

    return (
        <section
            className={cn(
                "w-full flex flex-col items-center gap-6 md:gap-8",
                isLeft ? "lg:flex-row" : "lg:flex-row-reverse",
                className
            )}
        >
            {/* Image column */}
            <div
                className={cn(
                    "w-full lg:w-1/2 flex",
                    "justify-center",
                    isLeft ? "lg:justify-end" : "lg:justify-start"
                )}
            >
                <img
                    src={imgSrc}
                    alt={imgAlt}
                    loading="lazy"
                    className={cn(
                        "h-auto w-full max-w-[420px] md:max-w-[520px] lg:max-w-[564px] object-contain rounded-lg",
                        imgClassName
                    )}
                />
            </div>

            {/* Text column */}
            <div className="w-full lg:w-1/2 flex justify-center lg:justify-start">
                <div className="w-full max-w-[596px] px-1.5 md:px-0">{element}</div>
            </div>
        </section>
    );
}
