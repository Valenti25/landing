"use client";

import * as React from "react";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import CardBlog from "@/components/features/blog/CardBlog";

export const articles = Array.from({ length: 9 }).map((_, i) => ({
  id: i,
  category: "หมวดหมู่",
  title: `บริษัทประเภท เล็ก #${i + 1}`,
  excerpt:
    "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam dignissim metus id...",
  image: "/images/chat-bot-1.png",
  date: new Date(Date.now() - i * 24 * 60 * 60 * 1000).toISOString(),
  views: 1200 + i * 37,
  href: `/blog/${i}`,
}));

export function Blog() {
  return (
    <section className="w-full py-12">
      <div className="container mx-auto px-4">
        <div className="md:text-center mb-2 md:mb-8 space-y-2">
          <h2 className="text-2xl flex flex-col-reverse md:block md:text-3xl font-bold">
            <span>บทความทั้งหมดของ </span>
            <span className="ml-2 inline-block">
              <Image
                src="/images/brand-icon.png"
                alt="inblox"
                width={132}
                height={44}
                className="h-11 w-auto inline-block ml-2 -mt-1"
              />
            </span>
          </h2>
          <p className="text-[#736862]">คัดสรรเนื้อหาที่น่าสนใจให้คุณ</p>
        </div>

        <div
          className="
          flex flex-nowrap overflow-x-auto gap-2 mb-10
          [-ms-overflow-style:none] [scrollbar-width:none]
          [&::-webkit-scrollbar]:hidden
        "
        >
          {[
            "ประเภทบทความ #1",
            "ประเภทบทความ #2",
            "ประเภทบทความ #3",
            "ประเภทบทความ #4",
            "ประเภทบทความ #5",
          ].map((tag, idx) => (
            <Badge
              key={idx}
              variant="outline"
              className="rounded-full p-2 !border-none text-[#F24822] bg-[#FEE4D6] hover:bg-[#FEE4D6]"
            >
              {tag}
            </Badge>
          ))}
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {articles.map((a) => (
            <CardBlog
              key={"_card_blog_" + a.id}
              id={a.id}
              category={a.category}
              title={a.title}
              excerpt={a.excerpt}
              image={a.image}
              date={a.date}
              views={a.views}
              href={a.href}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
