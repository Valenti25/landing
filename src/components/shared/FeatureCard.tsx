import { FeatureItem } from "./types";
import Link from "next/link";

export function FeatureCard({ item }: { item: FeatureItem }) {
  return (
    <Link
      href={item.href}
      className="group grid grid-cols-[44px_1fr] items-start gap-3 rounded-xl border border-transparent p-3 hover:border-gray-200 hover:bg-gray-50"
    >
      <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#FEE4D6] text-[#F24822] [&_svg]:h-5 [&_svg]:w-5">
        {item.icon}
      </div>
      <div className="min-w-0">
        <div className="flex items-center gap-2">
          <span className="truncate font-medium text-gray-900">{item.title}</span>
          {item.badge && (
            <span className="rounded-md bg-orange-100 px-1.5 py-0.5 text-[10px] font-semibold text-[#F24822]">
              {item.badge}
            </span>
          )}
        </div>
        <p className="mt-0.5 line-clamp-2 text-sm text-gray-600">{item.desc}</p>
      </div>
    </Link>
  );
}