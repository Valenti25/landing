"use client";

import * as React from "react";
import Link from "next/link";
import BlogWithTOC from "../../../components/features/blog/BlogWithTOC";
import RelatedSection from "@/components/features/blog/RelatedSection";
import { articles } from "../Blog";

export default function BlogDetail() {
  return (
    <section className="w-full">
      <div className="container mx-auto px-4">

        <nav className="pt-6 text-sm text-slate-500">
          <ol className="flex flex-wrap items-center gap-1">
            <li>
              <Link href="/blog" className="hover:underline text-[#F24822]">
                บทความทั้งหมด
              </Link>
            </li>
            <li className="opacity-50">/</li>
            <li className="text-slate-900">บทความ</li>
          </ol>
        </nav>

        <h1 className="mt-3 text-2xl md:text-3xl font-bold text-slate-900">
          Heading of บทความ
        </h1>

        <BlogWithTOC />

        <RelatedSection items={articles.map(article => ({ ...article, id: String(article.id) }))} />
      </div>
    </section>
  );
}
