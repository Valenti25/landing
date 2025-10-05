"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardFooter, CardHeader, CardContent } from "@/components/ui/card";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { CalendarDays, Eye } from "lucide-react";
import * as React from "react";

interface CardBlogProps {
  id: number;
  category: string;
  title: string;
  excerpt: string;
  image: string;
  date?: string | Date;
  views?: number;
  href?: string;
}

function formatDateTH(d: string | Date) {
  const dt = typeof d === "string" ? new Date(d) : d;
  return new Intl.DateTimeFormat("th-TH", {
    year: "numeric",
    month: "short",
    day: "numeric",
  }).format(dt);
}

export default function CardBlog({
  id,
  category,
  title,
  excerpt,
  image,
  date,
  views,
  href,
}: CardBlogProps) {
  const router = useRouter();
  const targetHref = href ?? `/blog/${id}`;

  const handleNavigate = React.useCallback(() => {
    router.push(targetHref);
  }, [router, targetHref]);

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      handleNavigate();
    }
  };

  return (
    <Card
      key={id}
      role="link"
      tabIndex={0}
      aria-label={title}
      onClick={handleNavigate}
      onKeyDown={onKeyDown}
      className={[
        "group relative flex h-full cursor-pointer flex-col overflow-hidden rounded-2xl",
        "!border-none bg-white shadow-lg transition-transform hover:-translate-y-1",
        "focus-visible:ring-2 focus-visible:ring-[#FEE4D6] focus-visible:ring-offset-2",
      ].join(" ")}
    >
      <div className="relative h-40 w-full bg-gray-100">
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw"
        />
      </div>

      <CardHeader className="flex flex-col gap-2">
        <Badge className="w-fit rounded-full bg-[#F24822]">{category}</Badge>
        <h3 className="text-lg font-bold text-slate-900 group-hover:text-[#F24822]">
          {title}
        </h3>
        <p className="line-clamp-2 text-sm text-slate-600">{excerpt}</p>
      </CardHeader>

      {(date || typeof views === "number") && (
        <CardContent className="px-4">
          <div className="flex items-center justify-between text-xs text-[#736862]">
            <div className="inline-flex items-center gap-1.5">
              {date && <CalendarDays className="h-4 w-4" aria-hidden="true" />}
              {date && <span>{formatDateTH(date)}</span>}
            </div>
            <div className="inline-flex items-center gap-1.5">
              {typeof views === "number" && <Eye className="h-4 w-4" aria-hidden="true" />}
              {typeof views === "number" && (
                <span>{views.toLocaleString("th-TH")}</span>
              )}
            </div>
          </div>
        </CardContent>
      )}

      <CardFooter className="mt-auto p-4">
        <Button
          size="sm"
          variant="outline"
          onClick={(e) => {
            e.stopPropagation(); 
            handleNavigate();
          }}
          className="mr-auto rounded-lg font-semibold !border-[#F24822] text-[#F24822] hover:bg-[#FEE4D6] hover:text-[#F24822]"
        >
          อ่านบทความ
        </Button>
      </CardFooter>
    </Card>
  );
}
