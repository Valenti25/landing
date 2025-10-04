"use client";

import React from "react";
import Image from "next/image";
export function ContactSection() {
  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    alert("ส่งข้อมูลเรียบร้อย (เดโม)");
  };

  return (
    <section className="bg-[#FFF7F3] flex items-center justify-center w-full">
      <div className="rounded-2xl p-10 mt-10 mx-3.5 container shadow-sm bg-white">
        <div className="mb-2 text-2xl md:text-4xl font-bold">
          ติดต่อ <span className="text-[#F24822]">Inblox</span>
        </div>
        <p className="mb-4 text-base md:text-xl text-[#6B5E5A]">
          จัดการแชทได้ทุกช่องทาง สร้างความประทับใจให้ลูกค้าอย่างต่อเนื่อง
        </p>

        <form onSubmit={onSubmit} className="space-y-3">
          <div className="grid gap-3 grid-cols-2">
            <input
              className="h-9 w-full rounded-md border bg-[#FAFAFA] px-3 text-sm outline-none placeholder:text-[#B7AAA6] "
              placeholder="Default Text"
              name="field1"
            />
            <input
              className="h-9 w-full rounded-md border bg-[#FAFAFA] px-3 text-sm outline-none placeholder:text-[#B7AAA6] "
              placeholder="Default Text"
              name="field2"
            />
          </div>

          <textarea
            rows={6}
            className="w-full rounded-md border bg-[#FAFAFA] p-3 pb-16 text-sm outline-none placeholder:text-[#B7AAA6] "
            placeholder="Default Text"
            name="message"
          />

          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-md bg-[#F24822] py-2 text-sm font-medium text-[#FAFAFA] transition active:translate-y-[1px]"
          >
            <Image src='/images/message-square-dot.png' alt="" width={16} height={15} className="lg:h-6 lg:w-6" />
            ส่งข้อมูล
          </button>
        </form>
      </div>
    </section>
  );
}
