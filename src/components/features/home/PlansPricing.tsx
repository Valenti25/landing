import React from 'react';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Check } from 'lucide-react';
import Image from 'next/image';

const ICON_SRC = {
  facebook: '/images/icon/facebook_icon.png',
  instagram: '/images/icon/instagram_icon.png',
  tiktok: '/images/icon/tiktok_icon.png',
  line: '/images/icon/line_icon.png',
  shopee: '/images/icon/shopee_icon.png',
  telegram: '/images/icon/telegram_icon.png',
  whatsapp: '/images/icon/whatsapp_icon.png',
  wechat: '/images/icon/wechat_icon.png',
  lazada: '/images/icon/lazada_icon.png',
};

const SocialIcon = ({ type }: { type: keyof typeof ICON_SRC }) => (
  <span className="z-10 flex items-center justify-center rounded-full group-hover:border-[#F24822]" title={type} aria-label={type}>
    <Image src={ICON_SRC[type]} alt={type} width={26} height={26} className="rounded-full bg-white object-contain group-hover:bg-[#FEE4D6]" />
  </span>
);

const TAB_MONTHS: Record<'3_month' | '6_month' | '12_month', number> = {
  '3_month': 3,
  '6_month': 6,
  '12_month': 12,
};

function parsePrice(str?: string) {
  if (!str) return null;
  const digits = str.replace(/[^\d]/g, '');
  if (!digits) return null;
  const n = Number(digits);
  return Number.isFinite(n) ? n : null;
}

function formatTHB(n: number) {
  return '฿' + n.toLocaleString('th-TH');
}

export function PlansPricing() {
  const PLANS: {
    name: string;
    price: { [key: string]: string };
    period: string;
    buttonText: string;
    buttonVariant: 'primary' | 'secondary' | 'outline';
    badge?: string;
    features: string[];
    socialIcons: (keyof typeof ICON_SRC)[];
    description: string;
    extraFeature?: string;
  }[] = [
    {
      name: 'Free',
      price: { '3_month': 'ฟรี', '6_month': 'ฟรี', '12_month': 'ฟรี' },
      period: '1 เดือน',
      buttonText: 'ติดต่อเรา',
      buttonVariant: 'primary',
      features: ['บรอดแคสต์', 'แดชบอร์ดวิเคราะห์ข้อมูล', 'รองรับทุกหน้าจอ คอมพิวเตอร์, ไอแพด, มือถือ'],
      socialIcons: ['facebook', 'line', 'tiktok'],
      description: 'สำหรับธุรกิจเริ่มต้น อยากทดลองใช้งานฟรีเบื้องต้น',
    },
    {
      name: 'Basic',
      price: { '3_month': '2,500', '6_month': '3,150', '12_month': '3,800' },
      period: '/เดือน',
      buttonText: 'ดูฟีเจอร์',
      buttonVariant: 'primary',
      features: ['บรอดแคสต์', 'แดชบอร์ดวิเคราะห์ข้อมูล', 'บอชช่วยตอบแชต', 'รองรับทุกหน้าจอ คอมพิวเตอร์, ไอแพด, มือถือ'],
      socialIcons: ['facebook', 'instagram', 'line', 'tiktok'],
      description: 'สำหรับธุรกิจขนาดเล็กที่ต้องการระบบแชททั้งทีมในแผนเดียว',
    },
    {
      name: 'Pro',
      price: { '3_month': '4,000', '6_month': '4,650', '12_month': '5,300' },
      period: '/เดือน',
      buttonText: 'ดูฟีเจอร์',
      buttonVariant: 'primary',
      features: ['บรอดแคสต์', 'แดชบอร์ดวิเคราะห์ข้อมูล', 'บอชช่วยตอบแชต', 'ตั้งค่าดาวนเชทอัตโนมัติแบบ Flow Builder', 'รองรับทุกหน้าจอ คอมพิวเตอร์, ไอแพด, มือถือ'],
      socialIcons: ['facebook', 'instagram', 'tiktok', 'line', 'wechat', 'telegram'],
      description: 'สำหรับทีมที่กำลังเติบโตซึ่งต้องการระบบอัตโนมัติและข้อมูลเชิงลึกเพื่อเพิ่มประสิทธิภาพในการให้บริการ',
    },
    {
      name: 'Ultra',
      price: { '3_month': '5,000', '6_month': '5,650', '12_month': '6,300' },
      period: '/เดือน',
      buttonText: 'ดูฟีเจอร์',
      buttonVariant: 'outline',
      badge: 'รวมทุกฟีเจอร์',
      features: [
        'บรอดแคสต์',
        'แดชบอร์ดวิเคราะห์ข้อมูล',
        'บอชช่วยตอบแชต',
        'ตั้งค่าดาวนเชทอัตโนมัติแบบ Flow Builder',
        'AI ช่วยตอบ',
        'รองรับทุกหน้าจอ คอมพิวเตอร์, ไอแพด, มือถือ',
      ],
      socialIcons: ['facebook', 'instagram', 'tiktok', 'line', 'wechat', 'telegram'],
      extraFeature: '+ Website Live Chat',
      description: 'สำหรับธุรกิจที่มองหาแชทบอทเก่งๆ และดำเนินการสนทนากับลูกค้าผ่านอัตโนมัติอย่างเต็มรูปแบบด้วย AI',
    },
    {
      name: 'Enterprise',
      price: { '3_month': '', '6_month': '', '12_month': '' },
      period: '',
      buttonText: 'ติดต่อเรา',
      buttonVariant: 'primary',
      features: [
        'ทุกฟีเจอร์',
        'จำนวนแชนแนลไม่จำกัดตามความต้องการ',
        'มีทีมคอยดูแลโดยเฉพาะ',
        'ตั้งค่าดาวนเชทอัตโนมัติแบบ Flow Builder ขั้นสูง',
        'รองรับทุกหน้าจอ คอมพิวเตอร์, ไอแพด, มือถือ',
        'มีการแจ้งเตือนตั้งค่าได้',
      ],
      socialIcons: ['facebook', 'instagram', 'tiktok', 'line', 'wechat', 'telegram', 'shopee', 'lazada'],
      extraFeature: '+ Website Live Chat',
      description: 'สำหรับธุรกิจที่มองหาแชทบอทเก่งๆ และดำเนินการสนทนากับลูกค้าผ่านอัตโนมัติอย่างเต็มรูปแบบด้วย AI',
    },
  ];

  return (
    <div className="flex flex-col items-center justify-center gap-6 px-6 py-16">
      <div className="container mx-auto flex flex-col items-center justify-center gap-3 max-lg:text-center">
        <p className="text-2xl font-bold text-[#212121] lg:text-4xl">Plans & Pricing</p>
        <span className="text-base text-[#736862] lg:text-xl">
          จัดการแชทได้ทุกช่องทาง สร้างความประทับใจให้ลูกค้าอย่างต่อเนื่อง เพิ่มโอกาสการขายได้ตลอด 24 ชั่วโมง
        </span>
      </div>

      <div>
        <Tabs defaultValue="3_month" className="items-center justify-center">
          <TabsList className="h-auto w-[345px] max-w-[724px] gap-2 rounded-full p-1.5 lg:w-full [&_button]:h-[35px] [&_button]:rounded-full [&_button]:text-[16px] [&_button]:font-semibold [&_button]:text-[#7B7F89] [&_button]:!shadow-none lg:[&_button]:h-[53px] lg:[&_button]:text-[24px] [&_button[data-state=active]]:text-[#303542]">
            <TabsTrigger value="3_month">3 เดือน</TabsTrigger>
            <TabsTrigger value="6_month">
              6 เดือน
              <span className="rounded-full bg-[#FEE4D6] px-2 py-1 text-[14px] font-normal text-[#F24822] max-lg:hidden">
                ประหยัด 5%
              </span>
            </TabsTrigger>
            <TabsTrigger value="12_month">
              รายปี{' '}
              <span className="rounded-full bg-[#FEE4D6] px-2 py-1 text-[14px] font-normal text-[#F24822] max-lg:hidden">
                ประหยัด 20%
              </span>
            </TabsTrigger>
          </TabsList>

          {(['3_month', '6_month', '12_month'] as const).map((tab) => (
            <TabsContent key={tab} value={tab}>
              <div className="no-scrollbar flex max-w-dvw justify-start overflow-x-auto py-6">
                <div className="flex gap-6 px-6">
                  {PLANS.map((plan, i) => {
                    const monthly = parsePrice(plan.price[tab]);
                    const months = TAB_MONTHS[tab];
                    const total = monthly ? monthly * months : null;

                    return (
                      <div
                        key={i}
                        className="group flex min-h-144 w-75 flex-col gap-6 rounded-[20px] p-6 shadow-[0_0_10px_0_rgba(0,0,0,0.10),0_0_30px_0_rgba(0,0,0,0.04)] hover:bg-[#F24822]"
                      >
                        <div className="flex min-h-[236px] flex-col justify-between">
                          <div>
                            <div className="flex justify-between">
                              <p className="text-[32px] font-bold text-[#303542] group-hover:text-white">{plan.name}</p>
                              {plan.badge && (
                                <div className="h-fit rounded-full bg-[#FEE4D6] px-2 py-1 text-sm font-semibold text-[#F24822] group-hover:bg-white">
                                  {plan.badge}
                                </div>
                              )}
                            </div>
                            <div className="min-h-[72px] text-lg leading-[23.4px] text-[#303542B2] group-hover:text-white">
                              {plan.description}
                            </div>
                          </div>

                          <div>
                            <div className="flex items-center gap-3">
                              <p className="text-[32px] font-bold text-[#F24822] group-hover:text-white">
                                {plan.price[tab]}
                              </p>
                              <span className="text-[20px] font-medium text-[#5E6475] group-hover:text-white">
                                {plan.period}
                              </span>
                            </div>

                            {total !== null && (
                              <div className="text-sm text-[#5E6475] group-hover:text-white">
                                ชำระรวม {months} เดือน:
                                <span className="font-semibold group-hover:text-white text-[#303542]"> {formatTHB(total)}</span>
                              </div>
                            )}

                            <Button className="mt-3 w-full bg-[#F24822] hover:bg-[#FEE4D6] hover:text-[#F24822] group-hover:bg-[#FEE4D6] group-hover:text-[#F24822]">
                              ติดต่อเรา
                            </Button>
                          </div>
                        </div>

                        <div className="flex flex-col gap-2">
                          <div className="divide-y divide-[#E7E7E7]">
                            <p className="pb-2 text-[20px] font-semibold text-[#303542] group-hover:text-white">ฟีเจอร์ที่ได้</p>
                            <div className="mt-2">
                              {plan.features.map((feature) => (
                                <div key={feature} className="flex items-center gap-2">
                                  <Check className="h-4 w-4 flex-shrink-0 text-[#F24822] group-hover:text-white" />
                                  <span className="text-sm text-zinc-700 group-hover:text-white lg:text-base">{feature}</span>
                                </div>
                              ))}
                            </div>
                          </div>

                          <div className="flex items-start gap-2">
                            <Check className="mt-0.5 h-4 w-4 flex-shrink-0 text-[#F24822] group-hover:text-white" />
                            <div>
                              <div className="-ml-1 flex items-center -space-x-1 lg:-space-x-2">
                                {plan.socialIcons.map((support) => (
                                  <SocialIcon key={support} type={support.toLowerCase() as keyof typeof ICON_SRC} />
                                ))}
                              </div>
                              {plan.extraFeature && (
                                <span className="text-sm text-[#303542] group-hover:text-white">{plan.extraFeature}</span>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </div>
  );
}
