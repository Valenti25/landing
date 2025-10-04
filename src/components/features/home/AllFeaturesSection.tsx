'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';

export function AllFeaturesSection() {
  const [activeFeature, setActiveFeature] = useState(0);

  const features = [
    {
      id: 0,
      title: 'Feature #1',
      description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam dignissim m',
      icon: '/images/message-circle.png',
      iconActive: '/images/message-circle.png',
      preview: '/images/hero.png',
    },
    {
      id: 1,
      title: 'Feature #2',
      description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam dignissim metus id odio suscipit.',
      icon: '/images/user.png',
      iconActive: '/images/user.png',
      preview: '/images/Detail-2.png',
    },
    {
      id: 2,
      title: 'Feature #3',
      description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam dignissim metus id odio suscipit.',
      icon: '/images/star.png',
      iconActive: '/images/star.png',
      preview: '/images/detailfeature-1.png',
    },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveFeature((prev) => (prev + 1) % features.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [features.length]);

  return (
    <div className="container mx-auto mt-12 lg:mt-16 lg:min-h-[596px] min-h-[540px]">
      <div className="mb-12 px-6 lg:text-center text-start">
        <h2 className="mb-3 flex font-bold items-center lg:justify-center text-2xl text-[#212121] md:text-4xl">
          ฟีเจอร์ทั้งหมดของ
          <Image className="ml-3 w-auto -mt-1 lg:mt-0 h-[36px] lg:w-[132px] lg:h-[44px]" src="/images/inblox.png" width={130} height={34} alt="inblox" priority />
        </h2>
        <p className="mx-auto mb-6 lg:mb-16 text-base 2xl:text-xl text-[#736862]">
          จัดการแชทได้ทุกช่องทาง สร้างความประทับใจให้ลูกค้าอย่างต่อเนื่อง เพิ่มโอกาสการขายได้ตลอด 24 ชั่วโมง
        </p>
      </div>

      <div className="mx-auto flex flex-col-reverse justify-center items-center md:flex-row md:items-center md:justify-center gap-10">
        <div className="relative rounded-xl w-[345px] h-[223px] md:w-[489px] md:h-[316px]">
          <Image
            key={features[activeFeature].preview}
            src={features[activeFeature].preview}
            alt={`preview ${features[activeFeature].title}`}
            fill
            className="object-cover rounded-xl transition-opacity duration-300"
            sizes="(min-width: 1024px) 489px, 345px"
            priority
          />
        </div>

        <div className="flex flex-col ">
          {features.map((feature, index) => {
            const isActive = activeFeature === index;
            const iconSrc = isActive ? feature.iconActive || feature.icon : feature.icon;

            return (
              <div key={feature.id} className="relative -my-1 lg:-my-2 w-[344px] h-[103px] lg:h-[135px] lg:w-[480px]">
                <button
                  onClick={() => setActiveFeature(index)}
                  className={[
                    'absolute inset-0 flex rounded-3xl transition duration-300 ease-out',
                    isActive ? 'z-10 bg-[#F24822] text-white shadow-[0_0_10px_0_rgba(0,0,0,0.10),_0_0_30px_0_rgba(0,0,0,0.04)]' : 'z-0 shadow-[0_0_10px_0_rgba(0,0,0,0.10),_0_0_30px_0_rgba(0,0,0,0.04)] bg-white text-black opacity-60',
                    isActive ? '' : 'scale-x-[calc(304/344)] scale-y-[calc(89/103)] xl:scale-x-[calc(384/480)] xl:scale-y-[calc(116/135)]',
                  ].join(' ')}
                >
                  <div className="flex items-center my-auto text-start">
                    <div
                      className={[
                        'lg:mx-6 ml-3 mr-6 flex lg:h-[64px] lg:w-[64px] w-[52px] h-[52px] shrink-0 items-center justify-center rounded-sm lg:rounded-lg',
                        isActive ? 'bg-white' : 'bg-[#FEE4D6]',
                      ].join(' ')}
                    >
                      <Image src={iconSrc} alt={feature.title} width={28} height={28} className="lg:h-[35px] lg:w-[35px]" priority />
                    </div>

                    <div className="flex flex-col">
                      <h3 className={['mb-1 font-bold transition-colors', isActive ? 'text-white' : 'text-[#212121]', 'lg:text-xl'].join(' ')}>
                        {feature.title}
                      </h3>
                      <p className={['transition-colors', isActive ? 'text-white' : 'text-[#736862]', 'text-xs lg:text-base'].join(' ')}>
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
