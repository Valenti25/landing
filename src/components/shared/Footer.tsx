"use client";

import Image from "next/image";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="w-full bg-white py-12">
      <div className="container mx-auto px-4">
        <div className="relative flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="bg-[#FF6730] text-white rounded-2xl shadow-lg p-8 w-full flex flex-col lg:flex-row gap-6 overflow-hidden">
            {/* Left side */}
            <div className="flex-1 flex flex-col gap-6">
              <div>
                <Image
                  src="/images/brand_icon_while.png"
                  alt="inblox"
                  width={223}
                  height={60}
                  className="h-[60px] md:h-auto w-auto"
                />
              </div>

              <p className="text-base leading-6 max-w-sm">
                99/8, นิว คอนเน็กซ์ เฮาส์ ดอนเมือง ถนน วิภาวดีรังสิต แขวงสนามบิน ดอนเมือง กรุงเทพมหานคร 10210
              </p>

              {/* Social icons */}
              <div className="flex items-center -space-x-2">
                {["line", "facebook", "tiktok", "instagram"].map((s) => (
                  <Image
                    key={s}
                    src={`/images/social_${s}.png`}
                    alt={s}
                    width={32}
                    height={32}
                    className="rounded-full"
                  />
                ))}
              </div>

              <div className="h-[212px] md:h-[220px] relative block lg:hidden">
                <Image
                  src="/images/chat-bot-1.png"
                  alt="inblox platform"
                  width={800}
                  height={500}
                  className="w-full md:w-[300px] md:left-16 absolute h-auto rounded-lg z-10"
                />
                <Image
                  src="/images/chat-bot-1.png"
                  alt="inblox platform"
                  width={800}
                  height={500}
                  className="w-full md:w-[300px] -top-12 -right-36 md:right-16 absolute h-auto rounded-lg z-1"
                />
              </div>

              {/* Links */}
              <div className="flex flex-wrap items-center gap-0 md:gap-3 text-sm mt-2">
                <Link href="/legal?section=privacy" className="hover:underline">
                  นโยบายความเป็นส่วนตัว
                </Link>
                <span className="opacity-70">|</span>
                <Link href="/legal?section=terms" className="hover:underline">
                  ข้อกำหนดและเงื่อนไข
                </Link>
                <span className="opacity-70">|</span>
                <Link href="/cookies" className="hover:underline">
                  คุกกี้
                </Link>
              </div>
            </div>

            {/* Right side */}
            <div className="flex-1 relative hidden lg:block">
              <Image
                src="/images/chat-bot-1.png"
                alt="inblox platform"
                width={800}
                height={500}
                className="w-full h-auto hidden lg:block absolute lg:-bottom-32 xl:-bottom-64 xl:-left-20 rounded-lg z-10"
              />
              <Image
                src="/images/chat-bot-1.png"
                alt="inblox platform"
                width={800}
                height={500}
                className="w-full h-auto hidden lg:block absolute lg:-top-32 lg:-right-32 xl:-top-64 xl:-right-32 rounded-lg z-1"
              />
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
