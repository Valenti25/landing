import { cn } from "@/lib/utils";
import CardBlog from "./CardBlog";

type Related = {
    id: string;
    title: string;
    excerpt: string;
    image: string;
    category: string;
};

export default function RelatedSection({ items }: { items: Related[] }) {
    return (
        <div className="mt-12">
            <h2 className="text-xl md:text-2xl font-bold">บทความที่เกี่ยวข้อง</h2>
            <p className="text-sm text-slate-500">Lorem penlentesque purus sollicitudin</p>

            <div
                className={cn(
                    "mt-4",
                    "flex lg:grid gap-4",
                    "flex-nowrap lg:flex-wrap",
                    "overflow-x-auto lg:overflow-visible",
                    "scroll-smooth touch-pan-x overscroll-x-contain",
                    "[-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
                    "snap-x snap-mandatory lg:snap-none",
                    "lg:grid-cols-4",
                    "px-1 -mx-1"
                )}
                role="listbox"
                aria-label="related articles scroller"
            >
                {items.slice(0, 4).map((a) => (
                    <div
                        key={"_card_blog_wrap_" + a.id}
                        className={cn(
                            "snap-start shrink-0",
                            "w-[82%] xs:w-64 sm:w-72 md:w-80",
                            "lg:w-auto"
                        )}
                    >
                        <CardBlog
                            key={"_card_blog_" + a.id}
                            category={a.category}
                            title={a.title}
                            excerpt={a.excerpt}
                            image={a.image}
                            id={parseInt(a.id.replace("rel-", ""))}
                        />
                    </div>
                ))}
            </div>
        </div>
    );
}
