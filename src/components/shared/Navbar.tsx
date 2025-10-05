'use client';

import Link from 'next/link';
import Image from 'next/image';
import * as React from 'react';
import { Button } from '../ui/button';
import { HoverCard, HoverCardTrigger, HoverCardContent } from '@/components/ui/hover-card';
import { Collapsible, CollapsibleTrigger, CollapsibleContent } from '@/components/ui/collapsible';
import { ChevronUp } from 'lucide-react';
import { FEATURES } from '@/constants/features-nav';
import { FeatureCard } from './FeatureCard';

// สไตล์เมนูหลักให้เหมือนกันทุกตัว (hover/focus เท่ากัน)
const navItemBase =
  'rounded-[8px] px-6 py-2 text-base transition ' +
  'border border-transparent ' +
  'hover:border-orange-200 hover:bg-[#FEE4D6]/60 hover:text-[#F24822] ' +
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FEE4D6] focus-visible:ring-offset-2 focus-visible:ring-offset-white';

function FeaturesMenuDesktop() {
  return (
    <HoverCard openDelay={50} closeDelay={50}>
      <HoverCardTrigger asChild>
        <Link
          href="/features"
          className={[
            navItemBase,
            'data-[state=open]:border-orange-200 data-[state=open]:bg-[#FEE4D6]/60 data-[state=open]:text-[#F24822]',
          ].join(' ')}
        >
          ฟีเจอร์
        </Link>
      </HoverCardTrigger>

      <HoverCardContent
        side="bottom"
        align="center"
        sideOffset={12}
        avoidCollisions={false}
        className="w-screen max-w-none border-0 bg-transparent p-0 shadow-none ring-0"
      >
        <div className="mx-auto w-[min(92vw,1000px)] overflow-hidden rounded-2xl bg-white shadow-xl ring-1 ring-black/5">
          <div className="flex items-center justify-between gap-4 p-4">
            <div className="flex items-center gap-3">
              <div className="flex items-center -space-x-2">
                {['Ellipse 2', 'Ellipse 6', 'Ellipse 7', 'Ellipse 3', 'Ellipse 4', 'Ellipse 5'].map((s) => (
                  <Image key={s} src={`/svg/${s}.svg`} alt={s} width={40} height={40} className="rounded-full" />
                ))}
              </div>
            </div>
            <Link
              href="/features"
              className="inline-flex items-center rounded-lg bg-[#FEE4D6] px-4 py-2 text-xs font-semibold text-[#F24822] hover:bg-orange-100"
            >
              ดูรายละเอียดฟีเจอร์
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-1 p-3 md:grid-cols-3 xl:grid-cols-4">
            {FEATURES.map((f) => (
              <FeatureCard key={f.href + f.title} item={f} />
            ))}
          </div>

          <div className="px-3 pb-3">
            <div className="mb-3 border-t border-[#E7E7E7]" />
            <Button asChild className="h-10 w-full rounded-xl bg-[#F24822] text-white hover:bg-[#e94520]">
              <Link href="/contact">รับทำเว็บไซต์ทุกรูปแบบ</Link>
            </Button>
          </div>
        </div>
      </HoverCardContent>
    </HoverCard>
  );
}

function FeaturesMenuMobile({ onLinkClick }: { onLinkClick?: () => void }) {
  return (
    <div className="mx-3 rounded-2xl bg-white p-3 shadow">
      <Collapsible>
        <CollapsibleTrigger className="group flex w-full items-center justify-center gap-1 rounded-xl bg-transparent px-3 py-2 text-center font-semibold transition-colors data-[state=open]:bg-[#FEE4D6]/60 data-[state=open]:text-[#F24822]">
          ฟีเจอร์
          <ChevronUp className="h-4 w-4 transition-transform group-data-[state=closed]:rotate-180" />
        </CollapsibleTrigger>

        <CollapsibleContent className="pt-3">
          <div className="grid grid-cols-2 gap-3">
            {FEATURES.map((f) => (
              <Link
                key={f.href + f.title}
                href={f.href}
                onClick={onLinkClick}
                className="rounded-xl border border-black/5 bg-white p-3 shadow-sm hover:bg-gray-50"
              >
                <div className="flex items-start gap-3">
                  <div className="inline-flex aspect-square h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg bg-[#FEE4D6] text-[#F24822] [&_svg]:h-4 [&_svg]:w-4">
                    {f.icon}
                  </div>
                  <div className="min-w-0">
                    <div className="font-semibold text-gray-800">{f.title}</div>
                    <div className="text-xs leading-5 text-gray-500">{f.desc}</div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </CollapsibleContent>
      </Collapsible>

      <div className="mt-3 h-px w-full bg-black/10" />
      <Link href="/price" onClick={onLinkClick} className="block py-3 text-center font-semibold text-gray-800">
        ราคา
      </Link>
      <div className="h-px w-full bg-black/10" />
      <Link href="/blog" onClick={onLinkClick} className="block py-3 text-center font-semibold text-gray-800">
        บทความ
      </Link>

      <Button asChild className="mt-4 h-11 w-full rounded-xl bg-[#F24822] text-white hover:bg-[#e94520]">
        <Link href="/contact">รับทำเว็บไซต์ทุกรูปแบบ</Link>
      </Button>
    </div>
  );
}

function MobileMenuOverlay({
  open,
  onClose,
  children,
}: {
  open: boolean;
  onClose: () => void;
  children: React.ReactNode;
}) {
  React.useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div role="dialog" aria-modal="true" className="animate-in slide-in-from-top fixed inset-0 z-50 bg-white duration-200 md:hidden">
      <div className="sticky top-0 z-10 flex items-center justify-between border-b border-black/10 bg-white px-4 py-3">
        <Link href="/" onClick={onClose} className="flex items-center gap-2">
          <Image src="/images/logo.png" alt="inblox" width={30} height={30} className="h-[30px] w-[30px]" />
          <span className="sr-only">กลับหน้าแรก</span>
        </Link>
        <button onClick={onClose} aria-label="ปิดเมนู" className="inline-flex h-9 w-9 items-center justify-center rounded-lg hover:bg-black/5">
          <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      <div className="h-[calc(100vh-56px)] overflow-y-auto bg-white pb-6">{children}</div>
    </div>
  );
}

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const toggleMenu = () => setIsMenuOpen((v) => !v);

  return (
    <nav className="sticky top-0 z-40 bg-white/80 backdrop-blur">
      <div className="h-[72px] px-4">
        {/* เปลี่ยนจาก flex → grid: 1fr auto 1fr เพื่อให้คอลัมน์กลางอยู่กึ่งกลางจริง */}
        <div className="mx-auto grid h-full grid-cols-[1fr_auto_1fr] items-center gap-2 md:gap-4">
          {/* ซ้าย: โลโก้ */}
          <Link href="/" className="justify-self-start">
            <Image src="/images/brand-icon.png" alt="inblox" width={132} height={44} className="hidden md:inline-block" priority />
            <Image src="/images/logo.png" alt="inblox" width={30} height={30} className="h-[30px] w-[30px] md:hidden" priority />
          </Link>

          {/* กลาง: เมนู (ซ่อนบนมือถือ) — จะอยู่กึ่งกลางเสมอ */}
          <div className="hidden items-center justify-center md:flex">
            <FeaturesMenuDesktop />
            <Link href="/price" className={navItemBase}>
              ราคา
            </Link>
            <Link href="/blog" className={navItemBase}>
              บทความ
            </Link>
          </div>

          {/* ขวา: ปุ่ม + Burger */}
          <div className="flex items-center justify-self-end gap-2">
            <Button asChild className="hidden rounded-lg bg-[#FEE4D6] px-10 text-[#F24822] hover:bg-[#FEE4D6] md:inline-flex">
              <Link href="/contact">
                <div>ทดลองใช้งานฟรี</div>
              </Link>
            </Button>
            <Button asChild className="hidden rounded-lg bg-[#F24822] px-10 text-white hover:bg-[#F24822] md:inline-flex">
              <Link href="/contact">
                <div>
                  <Image src="/svg/support.svg" alt="contact" width={16} height={16} className="inline-block" />
                </div>
                <div>ติดต่อเรา</div>
              </Link>
            </Button>

            {/* Burger สำหรับมือถือ */}
            <button className="md:hidden" onClick={toggleMenu} aria-label="Toggle Menu">
              <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {isMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      <MobileMenuOverlay open={isMenuOpen} onClose={() => setIsMenuOpen(false)}>
        <div className="px-2 pt-2">
          <FeaturesMenuMobile onLinkClick={() => setIsMenuOpen(false)} />
        </div>
      </MobileMenuOverlay>
    </nav>
  );
}
