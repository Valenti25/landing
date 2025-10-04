import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardFooter, CardHeader } from "@/components/ui/card";
import Image from "next/image";
import { useRouter } from "next/navigation";

interface CardBlogProps {
    id: number;
    category: string;
    title: string;
    excerpt: string;
    image: string;
}

export default function CardBlog({ id, category, title, excerpt, image }: CardBlogProps) {
    const router = useRouter();

    return (
        <Card
            key={id}
            className="flex flex-col !py-0 overflow-hidden !border-none rounded-2xl shadow-lg hover:-translate-y-1 transition-transform"
        >
            <div className="relative h-40 w-full bg-gray-100">
                <Image src={image} alt={title} fill className="object-cover" />
            </div>

            <CardHeader className="p-4 flex flex-col gap-2">
                <Badge className="w-fit bg-[#F24822] rounded-full">{category}</Badge>
                <h3 className="text-lg font-bold text-slate-900">{title}</h3>
                <p className="text-sm text-slate-600 line-clamp-2">{excerpt}</p>
            </CardHeader>

            <CardFooter className="p-4 mt-auto">
                <Button
                    size="sm"
                    variant={"outline"}
                    onClick={() => {
                        router.push(`/blog/${id}`);
                    }}
                    className="rounded-lg font-semibold !border-[#F24822] text-[#F24822] hover:bg-[#FEE4D6] hover:text-[#F24822] mr-auto"
                >
                    อ่านบทความ
                </Button>
            </CardFooter>
        </Card>
    );
}