'use client';

import * as React from 'react';
import { MessageSquare } from 'lucide-react';
import { Select, SelectTrigger, SelectContent, SelectItem, SelectValue } from '@/components/ui/select';

export default function ContactElement() {
  const [service, setService] = React.useState('');
  const [budget, setBudget] = React.useState('');

  // ให้ทุกช่อง (input/textarea/button) สูงเท่ากัน
  const controlCls =
    'h-12 w-full rounded-lg border border-[#EFE6E1] bg-[#FAFAFA] px-4 text-sm placeholder:text-[#B7AAA6] focus:border-[#F24822] focus:ring-2 focus:ring-[#FEE4D6] focus:outline-none md:text-base';

  return (
    <section className="mt-8 w-full shadow-[0_0_10px_0_rgba(0,0,0,0.10),0_0_30px_0_rgba(0,0,0,0.04)] bg-[#FFF7F3] py-10 md:py-12">
      <div className="container mx-auto px-4">
        <div className="w-full rounded-3xl bg-white p-5 shadow-[0_0_30px_0_rgba(0,0,0,0.04)] ring-1 ring-black/5 sm:p-6 md:p-10">
          <div className="flex items-center gap-2 text-2xl font-bold sm:text-3xl">
            <p>ติดต่อ</p>
            <p className="text-[#F24822]">Inblox</p>
          </div>
          <p className="mt-2 max-w-3xl text-[#736862]">
            จัดการแชทได้ทุกช่องทาง สร้างความประทับใจให้ลูกค้าอย่างต่อเนื่อง
          </p>

          <form className="mt-6 space-y-4">
            {/* Service */}
            <div className='bg-[#FAFAFA] border text-[#71717A] border-[#EFE6E1] rounded-lg'>
              <Select value={service} onValueChange={setService}>
                <SelectTrigger
                  size="lg"
                  className="w-full"
                  aria-label="เลือกบริการที่ต้องการ"
                >
                  <SelectValue placeholder="เลือกบริการที่ต้องการ" />
                </SelectTrigger>
                <SelectContent className="rounded-lg bg-white border-[#EFE6E1]">
                  <SelectItem value="omni">Omnichannel Inbox</SelectItem>
                  <SelectItem value="bot">AI Chatbot / Auto-Reply</SelectItem>
                  <SelectItem value="crm">CRM &amp; Broadcast</SelectItem>
                  <SelectItem value="integration">Integration / API</SelectItem>
                  <SelectItem value="other">อื่น ๆ</SelectItem>
                </SelectContent>
              </Select>
              <input type="hidden" name="service" value={service} />
            </div>

            {/* Inputs row 1 */}
            <div className="grid gap-3.5 grid-cols-2">
              <input name="field1" placeholder="Default Text" className={controlCls} />
              <input name="field2" placeholder="Default Text" className={controlCls} />
            </div>

            {/* Inputs row 2 */}
            <div className="grid gap-3.5 grid-cols-2">
              <input name="field3" placeholder="Default Text" className={controlCls} />
              <input name="field4" placeholder="Default Text" className={controlCls} />
            </div>

            {/* Budget */}
            <div className='bg-[#FAFAFA] border text-[#71717A] border-[#EFE6E1] rounded-lg'>
              <Select value={budget} onValueChange={setBudget}>
                <SelectTrigger
                  size="lg"
                  className="w-full"
                  aria-label="เลือกงบค่าใช้จ่าย"
                >
                  <SelectValue placeholder="เลือกงบค่าใช้จ่าย" />
                </SelectTrigger>
                <SelectContent className="rounded-lg bg-white border-[#EFE6E1]">
                  <SelectItem value="lt5k">ต่ำกว่า 5,000 บาท/เดือน</SelectItem>
                  <SelectItem value="5k-20k">5,000 - 20,000 บาท/เดือน</SelectItem>
                  <SelectItem value="20k-100k">20,000 - 100,000 บาท/เดือน</SelectItem>
                  <SelectItem value="gt100k">มากกว่า 100,000 บาท/เดือน</SelectItem>
                </SelectContent>
              </Select>
              <input type="hidden" name="budget" value={budget} />
            </div>

            {/* Message */}
            <div>
              <textarea
                name="message"
                placeholder="Default Text"
                rows={6}
                className="min-h-[153px] w-full rounded-lg border border-[#EFE6E1] bg-[#FAFAFA] px-4 py-3 text-sm placeholder:text-[#B7AAA6] focus:border-[#F24822] focus:ring-2 focus:ring-[#FEE4D6] focus:outline-none md:text-base"
              />
            </div>

            {/* Button */}
            <button
              type="submit"
              className="mt-2 flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-[#F24822] font-semibold text-white transition-colors hover:bg-[#e3411f] active:translate-y-[1px] disabled:opacity-60"
            >
              <MessageSquare className="h-5 w-5" />
              ส่งข้อมูล
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
