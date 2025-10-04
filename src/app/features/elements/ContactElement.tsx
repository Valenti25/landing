"use client";

import * as React from "react";
import { MessageSquare } from "lucide-react";

export default function ContactElement() {
    const [loading, setLoading] = React.useState(false);

    async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        const fd = new FormData(e.currentTarget);
        const payload = Object.fromEntries(fd.entries());
        setLoading(true);
        try {
            console.log("contact payload:", payload);
            alert("ส่งข้อมูลเรียบร้อยครับ");
            (e.target as HTMLFormElement).reset();
        } finally {
            setLoading(false);
        }
    }

    return (
        <section className="w-full bg-[#FFF7F3] py-10 md:py-12 mt-8">
            <div className="container mx-auto px-4">
                <div
                    className="
            w-full rounded-3xl bg-white p-5 sm:p-6 md:p-10
            shadow-[0_0_30px_0_rgba(0,0,0,0.04)] ring-1 ring-black/5
          "
                >
                    {/* Title */}
                    <div className="flex items-center gap-2 text-2xl sm:text-3xl font-bold">
                        <p>ติดต่อ</p>
                        <p className="text-[#F24822]">Inblox</p>
                    </div>
                    <p className="text-[#736862] mt-2 max-w-3xl">
                        จัดการแชทได้ทุกช่องทาง สร้างความประทับใจให้ลูกค้าอย่างต่อเนื่อง
                    </p>

                    {/* Form */}
                    <form onSubmit={onSubmit} className="mt-6">
                        <div className="grid grid-cols-2 md:grid-cols-2 gap-4">
                            <div>
                                <input
                                    name="name"
                                    placeholder="Default Text"
                                    autoComplete="name"
                                    className="
                    w-full h-11 rounded-lg px-4 text-sm md:text-base border border-black/10 bg-[#FAFAFA]
                    focus:outline-none focus:ring-2 focus:ring-[#FEE4D6] focus:border-[#F24822]
                    placeholder:text-[#71717A]
                  "
                                />
                            </div>
                            <div>
                                <input
                                    name="email"
                                    type="email"
                                    placeholder="Default Text"
                                    autoComplete="email"
                                    inputMode="email"
                                    className="
                    w-full h-11 rounded-lg px-4 text-sm md:text-base border border-black/10 bg-[#FAFAFA]
                    focus:outline-none focus:ring-2 focus:ring-[#FEE4D6] focus:border-[#F24822]
                    placeholder:text-[#71717A]
                  "
                                />
                            </div>

                            <div className="col-span-2">
                                <textarea
                                    name="message"
                                    placeholder="Default Text"
                                    rows={6}
                                    className="
                    w-full rounded-lg px-4 py-3 text-sm md:text-base border border-black/10 bg-[#FAFAFA]
                    focus:outline-none focus:ring-2 focus:ring-[#FEE4D6] focus:border-[#F24822]
                    placeholder:text-[#71717A]
                  "
                                />
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="
                mt-6 w-full h-8 rounded-lg
                bg-[#F24822] text-white font-semibold
                flex items-center justify-center gap-2
                transition-colors hover:bg-[#e3411f] disabled:opacity-60
                shadow-[0_0_10px_0_rgba(0,0,0,0.10)]
              "
                        >
                            <MessageSquare className="h-5 w-5" />
                            ส่งข้อมูล
                        </button>
                    </form>
                </div>
            </div>
        </section>
    );
}
