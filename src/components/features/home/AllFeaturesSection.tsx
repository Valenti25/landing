'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import Image from 'next/image';

const ROTATE_MS = 4000; // ความเร็วการเลื่อนออโต้ (มิลลิวินาที)

export function AllFeaturesSection() {
  const [activeFeature, setActiveFeature] = useState(0);
  const [paused, setPaused] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const features = useMemo(
    () => [
      {
        id: 0,
        title: 'Feature #1',
        description:
          'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam dignissim m',
        icon: '/images/message-circle.png',
        iconActive: '/images/message-circle.png',
        preview: '/images/hero.png',
      },
      {
        id: 1,
        title: 'Feature #2',
        description:
          'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam dignissim metus id odio suscipit.',
        icon: '/images/user.png',
        iconActive: '/images/user.png',
        preview: '/images/Detail-2.png',
      },
      {
        id: 2,
        title: 'Feature #3',
        description:
          'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam dignissim metus id odio suscipit.',
        icon: '/images/star.png',
        iconActive: '/images/star.png',
        preview: '/images/detailfeature-1.png',
      },
    ],
    []
  );

  useEffect(() => {
    if (paused || features.length === 0) return;
    const id = setInterval(() => {
      setActiveFeature((prev) => (prev + 1) % features.length);
    }, ROTATE_MS);
    return () => clearInterval(id);
  }, [paused, features.length]); 
  const pauseHandlers = {
    onPointerEnter: () => setPaused(true),
    onPointerLeave: () => setPaused(false),
    onTouchStart: () => setPaused(true),
    onTouchEnd: () => setPaused(false),
    onFocusCapture: () => setPaused(true),
    onBlurCapture: (e: React.FocusEvent<HTMLDivElement>) => {
      if (!e.currentTarget.contains(e.relatedTarget as Node)) {
        setPaused(false);
      }
    },
  };

  return (
    <div className="container mx-auto mt-12 min-h-[540px] lg:mt-16 lg:min-h-[596px]">
      <div className="mb-12 px-6 text-start lg:text-center">
        <h2 className="mb-3 flex items-center text-2xl font-bold text-[#212121] md:text-4xl lg:justify-center">
          ฟีเจอร์ทั้งหมดของ
          <Image
            className="ml-3 -mt-1 h-[36px] w-auto lg:mt-0 lg:h-[44px] lg:w-[132px]"
            src="/images/inblox.png"
            width={130}
            height={34}
            alt="inblox"
            priority
          />
        </h2>
        <p className="mx-auto mb-6 text-base text-[#736862] lg:mb-16 2xl:text-xl">
          จัดการแชทได้ทุกช่องทาง สร้างความประทับใจให้ลูกค้าอย่างต่อเนื่อง เพิ่มโอกาสการขายได้ตลอด 24 ชั่วโมง
        </p>
      </div>

      <div
        ref={containerRef}
        className="mx-auto flex flex-col-reverse items-center justify-center gap-10 md:flex-row md:items-center md:justify-center"
        {...pauseHandlers}
      >
        <div className="relative h-[223px] w-[345px] rounded-xl md:h-[316px] md:w-[489px]">
          <Image
            key={features[activeFeature].preview}
            src={features[activeFeature].preview}
            alt={`preview ${features[activeFeature].title}`}
            fill
            className="rounded-xl object-cover transition-opacity duration-300"
            sizes="(min-width: 1024px) 489px, 345px"
            priority
          />
        </div>

        <div className="flex flex-col">
          {features.map((feature, index) => {
            const isActive = activeFeature === index;
            const iconSrc = isActive ? feature.iconActive || feature.icon : feature.icon;

            return (
              <div
                key={feature.id}
                className="relative -my-1 h-[103px] w-[344px] lg:-my-2 lg:h-[135px] lg:w-[480px]"
              >
                <button
                  type="button"
                  onClick={() => setActiveFeature(index)}
                  className={[
                    'absolute inset-0 flex hover:cursor-pointer rounded-3xl transition duration-300 ease-out',
                    isActive
                      ? 'z-10 bg-[#F24822] text-white shadow-[0_0_10px_0_rgba(0,0,0,0.10),0_0_30px_0_rgba(0,0,0,0.04)]'
                      : 'z-0 bg-white text-black opacity-60 shadow-[0_0_10px_0_rgba(0,0,0,0.10),0_0_30px_0_rgba(0,0,0,0.04)]',
                    isActive
                      ? ''
                      : 'scale-x-[calc(304/344)] scale-y-[calc(89/103)] xl:scale-x-[calc(384/480)] xl:scale-y-[calc(116/135)]',
                  ].join(' ')}
                >
                  <div className="my-auto flex items-center text-start">
                    <div
                      className={[
                        'mx-3 mr-6 flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-sm lg:mx-6 lg:h-[64px] lg:w-[64px] lg:rounded-lg',
                        isActive ? 'bg-white' : 'bg-[#FEE4D6]',
                      ].join(' ')}
                    >
                      <Image
                        src={iconSrc}
                        alt={feature.title}
                        width={28}
                        height={28}
                        className="lg:h-[35px] lg:w-[35px]"
                        priority
                      />
                    </div>

                    <div className="flex flex-col">
                      <h3
                        className={[
                          'mb-1 font-bold transition-colors lg:text-xl',
                          isActive ? 'text-white' : 'text-[#212121]',
                        ].join(' ')}
                      >
                        {feature.title}
                      </h3>
                      <p
                        className={[
                          'text-xs transition-colors lg:text-base',
                          isActive ? 'text-white' : 'text-[#736862]',
                        ].join(' ')}
                      >
                        {feature.description}
                      </p>
                    </div>
                  </div>
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
