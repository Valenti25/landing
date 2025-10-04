import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Users } from "lucide-react";
import Image from "next/image";

function FeatureAccordion() {
    return (
        <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="benefit-1" className="border-0">
                <AccordionTrigger
                    className="
                      group flex w-full items-center justify-between gap-3 rounded-xl px-4 py-3 text-left
                      transition-colors
                      data-[state=open]:bg-[#FFF3EF]    /* พื้นส้มอ่อนตอนเปิด */
                    "
                >
                    <div className="flex items-center gap-3">
                        <span
                            className="
                              inline-flex h-6 w-6 items-center justify-center rounded-full
                              text-slate-500
                              group-data-[state=open]:bg-[#FEE4D6]
                              group-data-[state=open]:text-[#F24822]
                            "
                        >
                            <Users className="h-4 w-4" />
                        </span>

                        {/* ข้อความหัวข้อ */}
                        <span
                            className="
                              text-[17px] font-medium text-slate-700
                              group-data-[state=open]:font-semibold
                              group-data-[state=open]:text-[#F24822]
                            "
                        >
                            Benefit of Feature
                        </span>
                    </div>
                </AccordionTrigger>

                <AccordionContent className="pl-11 pr-2 pt-3 text-slate-700">
                    <p>
                        (Detail of Benefit) Lorem ipsum dolor sit amet, consectetur
                        adipiscing elit. Nullam dignissim metus id odio suscipit.
                    </p>
                </AccordionContent>
            </AccordionItem>

            <AccordionItem value="benefit-2" className="border-0">
                <AccordionTrigger
                    className="
                      group flex w-full items-center justify-between gap-3 rounded-xl px-4 py-3 text-left
                      transition-colors
                      data-[state=open]:bg-[#FFF3EF]
                    "
                >
                    <div className="flex items-center gap-3">
                        <span
                            className="
                              inline-flex h-6 w-6 items-center justify-center rounded-full
                              text-slate-500
                              group-data-[state=open]:bg-[#FEE4D6]
                              group-data-[state=open]:text-[#F24822]
                            "
                        >
                            <Users className="h-4 w-4" />
                        </span>
                        <span
                            className="
                              text-[17px] font-medium text-slate-700
                              group-data-[state=open]:font-semibold
                              group-data-[state=open]:text-[#F24822]
                            "
                        >
                            Benefit of Feature
                        </span>
                    </div>
                </AccordionTrigger>

                <AccordionContent className="pl-11 pr-2 pt-3 text-slate-700">
                    <p>
                        (Detail of Benefit) Lorem ipsum dolor sit amet, consectetur
                        adipiscing elit. Nullam dignissim metus id odio suscipit.
                    </p>
                </AccordionContent>
            </AccordionItem>
        </Accordion>
    );
}

export default function Feature3() {
    return (
        <div className="w-full max-w-[596px] mx-auto px-4 sm:px-0 flex flex-col items-start">
            <div className="flex items-center gap-3 sm:gap-4">
                <div className="p-2.5 sm:p-3 bg-[#FEE4D6] rounded-xl">
                    <Image
                        src="/svgs/chat-more.svg"
                        alt="Chat More"
                        width={32}
                        height={32}
                        className="h-6 w-6 sm:h-8 sm:w-8"
                    />
                </div>
            </div>

            <h2 className="mt-2 text-2xl sm:text-3xl md:text-4xl font-bold">
                Detail Feature #2
            </h2>

            <p className="mt-2 text-sm sm:text-base text-slate-700 max-w-prose">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam dignissim metus id odio suscipi
            </p>

            <div className="mt-4 sm:mt-5 w-full">
                <FeatureAccordion />
            </div>
        </div>

    );
}