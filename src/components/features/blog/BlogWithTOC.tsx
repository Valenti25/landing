// app/articles/[slug]/ArticleWithTOC.tsx
"use client";

import * as React from "react";
import { ChevronLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

type SectionKey = "intro" | "topic-1" | "topic-2" | "topic-3" | "topic-4" | "summary";

const toc = [
    { value: "intro", label: "บทนำ" },
    { value: "topic-1", label: "หัวข้อ #1" },
    { value: "topic-2", label: "หัวข้อ #2" },
    { value: "topic-3", label: "หัวข้อ #3" },
    { value: "topic-4", label: "หัวข้อ #4" },
    { value: "summary", label: "สรุป" },
] as const;

export default function BlogWithTOC() {
    const [current, setCurrent] = React.useState<SectionKey>("intro");

    const sectionRefs = React.useRef<Record<SectionKey, HTMLElement | null>>({
        intro: null,
        "topic-1": null,
        "topic-2": null,
        "topic-3": null,
        "topic-4": null,
        summary: null,
    });

    React.useEffect(() => {
        const io = new IntersectionObserver(
            (entries) => {
                const visible = entries
                    .filter((e) => e.isIntersecting)
                    .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

                if (visible?.target?.id) {
                    setCurrent(visible.target.id as SectionKey);
                }
            },
            {
                rootMargin: "-96px 0px -60% 0px",
                threshold: [0, 0.25, 0.5, 0.75, 1],
            }
        );

        Object.values(sectionRefs.current).forEach((el) => el && io.observe(el));
        return () => io.disconnect();
    }, []);

    const scrollToSection = (key: SectionKey) => {
        const el = sectionRefs.current[key];
        if (!el) return;
        const y = el.getBoundingClientRect().top + window.scrollY - 96;
        window.scrollTo({ top: y, behavior: "smooth" });
        setCurrent(key);
        history.replaceState(null, "", `#${key}`);
    };

    const onClickNav =
        (v: SectionKey) => (e: React.MouseEvent<HTMLAnchorElement>) => {
            e.preventDefault();
            scrollToSection(v);
        };

    return (
        <div className="container mx-auto pb-24 scroll-smooth">
            <div className="md:hidden sticky top-0 z-40 bg-white/90 backdrop-blur px-3 py-3 flex items-center justify-between">
                <button
                    onClick={() =>
                        history.length > 1
                            ? history.back()
                            : window.scrollTo({ top: 0, behavior: "smooth" })
                    }
                    className="inline-flex items-center gap-1 text-slate-700"
                >
                    <ChevronLeft className="h-5 w-5" />
                    <span>Back</span>
                </button>

                <Button
                    size="sm"
                    className="rounded-full bg-[#FEE4D6] text-[#F24822] hover:bg-[#FEE4D6]"
                    onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                >
                    ไปบนสุด
                </Button>
            </div>
            <div className="mt-6 grid grid-cols-1 gap-8 md:grid-cols-[260px_minmax(0,1fr)]">
                <aside className="hidden md:block md:sticky md:top-20 self-start">
                    <nav className="flex flex-col gap-2">
                        {toc.map((t) => {
                            const active = current === t.value;
                            return (
                                <a
                                    key={t.value}
                                    href={`#${t.value}`}
                                    onClick={onClickNav(t.value)}
                                    aria-current={active ? "true" : undefined}
                                    className={[
                                        "w-full justify-start text-base font-medium rounded-[8px] px-4 py-2 transition-colors",
                                        active
                                            ? "bg-[#FFE8E1] text-[#F24822] font-bold"
                                            : "text-slate-700 hover:bg-black/[0.03]",
                                    ].join(" ")}
                                >
                                    {t.label}
                                </a>
                            );
                        })}
                    </nav>
                </aside>

                <main className="flex-1">
                    <div className="space-y-16">
                        <section
                            id="intro"
                            ref={(el) => {
                                sectionRefs.current["intro"] = el;
                            }}
                            className="scroll-mt-28"
                        >
                            <div className="prose prose-slate max-w-none text-[#303542]">
                                <h2>บทนำ</h2>
                                <p>
                                    Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                                    Integer efficitur placerat magna…
                                </p>
                            </div>
                        </section>

                        {(["topic-1", "topic-2", "topic-3", "topic-4"] as SectionKey[]).map(
                            (key, idx) => (
                                <section
                                    key={key}
                                    id={key}
                                    ref={(el) => {
                                        sectionRefs.current[key] = el;
                                    }}
                                    className="scroll-mt-28"
                                >
                                    <div className="prose prose-slate max-w-none text-[#303542]">
                                        <h2>หัวข้อ #{idx + 1}</h2>
                                        <p>
                                            Cras sit amet pulvinar mauris. Quisque bibendum arcu at
                                            aliquam mattis…
                                        </p>
                                        <ul>
                                            <li>ประเด็นย่อย 1</li>
                                            <li>ประเด็นย่อย 2</li>
                                            <li>ประเด็นย่อย 3</li>
                                        </ul>
                                    </div>
                                </section>
                            )
                        )}

                        <section
                            id="summary"
                            ref={(el) => {
                                sectionRefs.current["summary"] = el;
                            }}
                            className="scroll-mt-28"
                        >
                            <div className="prose prose-slate max-w-none text-[#303542]">
                                <h2>สรุป</h2>
                                <p>
                                    Suspendisse potenti. Aenean euismod justo at tempor iaculis…
                                </p>
                            </div>
                        </section>
                    </div>
                </main>
            </div>
        </div>
    );
}
