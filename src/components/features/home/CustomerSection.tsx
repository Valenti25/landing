'use client';

import React from 'react';
import Marquee from 'react-fast-marquee';

type Logo = {
  src: string;
  alt: string;
  href?: string;
};

const DEFAULT_LOGOS: Logo[] = [
  { src: '/svg/Logo.svg', alt: 'Logo Ipsum 0' },
  { src: '/svg/Logo-1.svg', alt: 'Logo Ipsum 1' },
  { src: '/svg/Logo-2.svg', alt: 'Logo Ipsum 2' },
  { src: '/svg/Logo-3.svg', alt: 'Logo Ipsum 3' },
  { src: '/svg/Logo-4.svg', alt: 'Logo Ipsum 4' },
  { src: '/svg/Logo-5.svg', alt: 'Logo Ipsum 5' },
];

export function CustomerSection({ logos = DEFAULT_LOGOS }: { logos?: Logo[] }) {
  return (
    <section aria-labelledby="customer-heading" className="satoshi">
      <div className="mx-auto container min-h-[235px]">
        <header className="text-center">
          <h2 id="customer-heading" className="text-2xl font-bold tracking-tight text-zinc-900 md:text-4xl">
            Customer <span className="text-[#F24822]">Inblox</span>
          </h2>
          <p className="mt-[12px] text-sm text-[#736862] hidden md:block md:text-2xl">
            ได้รับความไว้วางใจจากบริษัทชั้นนำ
          </p>
        </header>

        <div className="mt-[36px] md:hidden">
          <div className="grid grid-cols-3 place-items-center gap-x-8 gap-y-6">
            {(logos.length > 6 ? logos.slice(0, 6) : logos).map((logo, i) => {
              const Img = (
                <img
                  src={logo.src}
                  alt={logo.alt}
                  loading="lazy"
                  decoding="async"
                  className="h-6 w-auto opacity-60 grayscale transition-opacity hover:opacity-100"
                />
              );
              return logo.href ? (
                <a key={`${logo.src}-${i}`} href={logo.href} target="_blank" rel="noreferrer noopener" aria-label={logo.alt}>
                  {Img}
                </a>
              ) : (
                <div key={`${logo.src}-${i}`}>{Img}</div>
              );
            })}
          </div>
        </div>

        <div className="relative mt-8 hidden overflow-hidden md:block">
          <Marquee gradient={false} speed={40} pauseOnHover autoFill loop={0}>
            {logos.map((logo, i) => {
              const Img = (
                <img
                  src={logo.src}
                  alt={logo.alt}
                  loading="lazy"
                  decoding="async"
                  className="mx-10 h-[40px] w-[169px] opacity-60 grayscale transition-opacity hover:opacity-100"
                />
              );
              return logo.href ? (
                <a key={`${logo.src}-${i}`} href={logo.href} target="_blank" rel="noreferrer noopener" aria-label={logo.alt}>
                  {Img}
                </a>
              ) : (
                <div key={`${logo.src}-${i}`}>{Img}</div>
              );
            })}
          </Marquee>
        </div>
      </div>

      <style jsx>{`
        .satoshi {
          font-family: 'Satoshi Var', 'Satoshi-Regular', system-ui, -apple-system,
            'Segoe UI', Roboto, Helvetica, Arial, 'Apple Color Emoji', 'Segoe UI Emoji' !important;
        }
      `}</style>
    </section>
  );
}
