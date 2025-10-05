"use client";

import * as React from "react";
import { ChevronLeft } from "lucide-react";
import Image from "next/image";
import type { ActiveTab } from "@/app/legal/Legal";
import { Button } from "@/components/ui/button";

interface TabContentProps {
  activeTab: ActiveTab;
  onSwitchTab?: (t: ActiveTab) => void;
}

const tabLabel = [
  { value: "consent", label: "การยอมรับเงื่อนไข" },
  { value: "account", label: "บัญชีผู้ใช้" },
  { value: "plans-billing", label: "แผนบริการ การชำระเงิน" },
  { value: "permitted-use", label: "การใช้งานที่อนุญาต" },
  { value: "user-content", label: "เนื้อหาของผู้ใช้" },
] as const;

type TabValue = (typeof tabLabel)[number]["value"];

export default function TabContent({ activeTab, onSwitchTab }: TabContentProps) {
  const [current, setCurrent] = React.useState<TabValue>("consent");

  const sectionRefs = React.useRef<Record<TabValue, HTMLElement | null>>({
    consent: null,
    account: null,
    "plans-billing": null,
    "permitted-use": null,
    "user-content": null,
  });

  React.useEffect(() => {
    if (!window.matchMedia("(min-width: 768px)").matches) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target?.id) setCurrent(visible.target.id as TabValue);
      },
      { root: null, rootMargin: "-120px 0px -40% 0px", threshold: [0.2, 0.4, 0.6, 0.8] }
    );

    Object.values(sectionRefs.current).forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);


  React.useEffect(() => {
    setCurrent("consent");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [activeTab]);

  const onClickNav =
    (v: TabValue) => (e: React.MouseEvent<HTMLAnchorElement>) => {
      e.preventDefault();
      const el = sectionRefs.current[v];
      if (!el) return;
      const y = el.getBoundingClientRect().top + window.scrollY - 104;
      window.scrollTo({ top: y, behavior: "smooth" });
      setCurrent(v);
      history.replaceState(null, "", `#${v}`);
    };

  const renderContentTerms = (v: TabValue) => {
    switch (v) {
      case "consent":
        return (
          <div className="prose prose-lg pt-7 max-w-none text-[#736862]">
            <h2>การยอมรับเงื่อนไข</h2>
            <p>เมื่อคุณเข้าถึงหรือใช้บริการ ถือว่าคุณยอมรับเงื่อนไขนี้และนโยบายที่อ้างอิงถึงทั้งหมด หากไม่เห็นด้วย โปรดงดใช้บริการ</p>

            <h2 className="mt-4">บัญชีผู้ใช้</h2>
            <p>คุณต้องให้ข้อมูลที่ถูกต้อง เก็บรักษารหัสผ่านเป็นความลับ และรับผิดชอบการใช้งานทั้งหมดที่เกิดจากบัญชีของคุณ เราอาจระงับ/ยกเลิกบัญชีที่ละเมิดเงื่อนไข</p>

            <h2 className="mt-4">แผนบริการ การชำระเงิน และการคืนเงิน</h2>
            <p>รายละเอียดราคา/รอบบิล: ดูที่ [ลิงก์แผนราคา] ภาษี/ค่าธรรมเนียมเป็นไปตามกฎหมาย นโยบายคืนเงิน (ถ้ามี): [เงื่อนไขคืนเงินแบบย่อ]</p>

            <h2 className="mt-4">การใช้งานที่อนุญาตและข้อห้าม</h2>
            <p>อนุญาตให้ใช้เพื่อวัตถุประสงค์ที่ชอบด้วยกฎหมาย ห้าม: การรีเวิร์สเอนจิเนียร์ สแปม มัลแวร์ สร้างภาระระบบ เก็บข้อมูลผู้อื่นโดยไม่ได้รับอนุญาต หรือใช้งานผิดกฎหมาย/ละเมิดทรัพย์สินทางปัญญา</p>

            <h2 className="mt-4">เนื้อหาของผู้ใช้ & สิทธิในทรัพย์สินทางปัญญา</h2>
            <p>คุณเป็นเจ้าของเนื้อหาของคุณ แต่ให้สิทธิเราแบบไม่ผูกขาดเพื่อจัดเก็บ/ประมวลผลเพื่อให้บริการ เนื้อหา/ซอฟต์แวร์/ดีไซน์ของบริการเป็นทรัพย์สินของบริษัท</p>

            <h2 className="mt-4">บริการของบุคคลที่สาม</h2>
            <p>บริการอาจลิงก์ไปยังผู้ให้บริการภายนอก ซึ่งมีเงื่อนไขของตนเอง เราไม่รับผิดชอบต่อการให้บริการ/ความเสียหายจากภายนอกนั้น</p>

            <h2 className="mt-4">การรับประกันแบบจำกัด</h2>
            <p>บริการให้ “ตามสภาพ” เราไม่รับรองว่าจะปราศจากข้อผิดพลาดหรือพร้อมใช้งานตลอดเวลา</p>

            <h2 className="mt-4">ข้อจำกัดความรับผิด</h2>
            <p>บริษัทไม่รับผิดชอบความเสียหายทางอ้อม/พิเศษ/ตามเหตุบังเอิญ ขอบเขตสูงสุดรวมไม่เกินจำนวนค่าบริการที่คุณชำระใน [X] เดือนล่าสุด ตามที่กฎหมายอนุญาต</p>

            <h2 className="mt-4">การชดใช้ความเสียหาย</h2>
            <p>คุณยอมรับที่จะชดใช้ค่าเสียหายให้บริษัทจากการเรียกร้องที่เกิดจากการใช้บริการโดยฝ่าฝืนเงื่อนไขนี้/กฎหมาย</p>

            <h2 className="mt-4">การยุติการให้บริการ</h2>
            <p>เราสามารถระงับ/ยุติการให้บริการได้หากมีการละเมิดเงื่อนไข คุณสามารถยุติได้ทุกเมื่อโดยเลิกใช้บริการ/ยกเลิกสมาชิก</p>

            <h2 className="mt-4">กฎหมายที่ใช้บังคับและข้อพิพาท</h2>
            <p>กฎหมายไทยเป็นกฎหมายที่ใช้บังคับ ข้อพิพาทให้พิจารณาที่ศาล [จังหวัด/ศาลที่กำหนด] เว้นแต่ตกลงเป็นอย่างอื่น</p>

            <h2 className="mt-4">การแก้ไขเงื่อนไข</h2>
            <p>เราอาจปรับปรุงเงื่อนไขเป็นครั้งคราว โดยจะแจ้งผ่าน [อีเมล/ประกาศในระบบ] การใช้บริการต่อไปถือว่ายอมรับฉบับปรับปรุง</p>
          </div>
        );
      case "account":
        return <div className="prose prose-lg max-w-none text-[#736862]"><h1>บัญชีผู้ใช้</h1></div>;
      case "plans-billing":
        return <div className="prose prose-lg max-w-none text-[#736862]"><h1>แผนบริการ การชำระเงิน</h1></div>;
      case "permitted-use":
        return <div className="prose prose-lg max-w-none text-[#736862]"><h1>การใช้งานที่อนุญาต</h1></div>;
      case "user-content":
        return <div className="prose prose-lg max-w-none text-[#736862]"><h1>เนื้อหาของผู้ใช้</h1></div>;
      default:
        return null;
    }
  };

  const renderContentPrivacyMoblie = () => {
    return (
      <div className="prose prose-lg max-w-none text-[#736862]">
        <h1>1. Introduction</h1>
        <p>We value your privacy. The information you provide will only be collected and used for specific purposes</p>

        <h1 className="mt-4">2. Information We Collect</h1>
        <ul className="list-disc pl-6 marker:text-[#736862]">
          <li>Personal Information: Name, email, phone number</li>
          <li>Usage Data: Logs, cookies, browsing behavior</li>
        </ul>

        <h1 className="mt-4">3. How We Use Your Information</h1>
        <ul className="list-disc pl-6 marker:text-[#736862]">
          <li>To improve user experience</li>
          <li>To communicate updates, notifications, or support</li>
          <li>For analytics and service improvement</li>
        </ul>

        <h1 className="mt-4">4. Disclosure of Information</h1>
        <ul className="list-disc pl-6 marker:text-[#736862]">
          <li>We do not share information with third parties except service providers (e.g., payment gateways, hosting, cloud storage)</li>
          <li>Required by law or legal processes</li>
        </ul>

        <h1 className="mt-4">5. Data Security</h1>
        <ul className="list-disc pl-6 marker:text-[#736862]">
          <li>Encryption and secure storage methods</li>
          <li>Restricted access to authorized personnel only</li>
        </ul>

        <h1 className="mt-4">6. Your Rights</h1>
        <ul className="list-disc pl-6 marker:text-[#736862]">
          <li>Access and correct your personal data</li>
          <li>Request deletion or discontinue service</li>
        </ul>

        <h1 className="mt-4">7. Changes to Privacy Policy</h1>
        <p>We may update the policy and will notify users in advance.</p>
      </div>
    );
  }

  const renderContentPrivacy = (v: TabValue) => {
    switch (v) {
      case "consent":
        return (
          <div className="prose prose-lg max-w-none text-[#736862]">
            <h2>1. ข้อมูลส่วนบุคคลที่เราเก็บรวบรวม</h2>
            <p>เราจะเก็บรวบรวมข้อมูลส่วนบุคคลของท่านเท่าที่จำเป็นภายใต้วัตถุประสงค์อันชอบด้วยกฎหมาย โดยข้อมูลที่เรารวบรวมอาจรวมถึง:</p>
            <ul className="list-disc pl-6 marker:text-[#736862]">
              <li>ข้อมูลที่ระบุตัวตนโดยตรง: เช่น ชื่อ-นามสกุล, อายุ, วันเดือนปีเกิด, หมายเลขบัตรประจำตัวประชาชน, หมายเลขหนังสือเดินทาง</li>
              <li>ข้อมูลสำหรับติดต่อ: เช่น ที่อยู่, หมายเลขโทรศัพท์, อีเมล, บัญชีผู้ใช้งานโซเชียลมีเดีย</li>
              <li>ข้อมูลบัญชีผู้ใช้: เช่น ชื่อผู้ใช้, รหัสผ่าน, ประวัติการใช้บริการ</li>
              <li>ข้อมูลทางการเงิน: เช่น หมายเลขบัตรเครดิต/เดบิต, ข้อมูลบัญชีธนาคาร, ประวัติการชำระเงิน</li>
              <li>ข้อมูลทางเทคนิคและการใช้งาน: เช่น หมายเลข IP Address, ประเภทของเบราว์เซอร์, Cookie ID, ข้อมูลการเข้าชมเว็บไซต์และแอปพลิเคชัน (Log File)</li>
              <li>ข้อมูลอื่นๆ: เช่น รูปภาพ, ข้อมูลที่ท่านให้ไว้เมื่อติดต่อกับเราหรือฝ่ายบริการลูกค้า, ข้อมูลการตอบแบบสำรวจ</li>
            </ul>

            <h2 className="mt-4">2. วัตถุประสงค์ในการเก็บรวบรวม ใช้ และเปิดเผยข้อมูลส่วนบุคคล</h2>
            <p>เราประมวลผลข้อมูลส่วนบุคคลของท่านเพื่อวัตถุประสงค์ดังต่อไปนี้</p>
            <ul className="list-disc pl-6 marker:text-slate-500">
              <li>เพื่อจัดหาและส่งมอบบริการให้แก่ท่านตามสัญญา</li>
              <li>เพื่อยืนยันตัวตนและสร้างบัญชีผู้ใช้บริการ</li>
              <li>เพื่อดำเนินการชำระเงินค่าบริการและธุรกรรมต่างๆ</li>
              <li>เพื่อสื่อสารกับท่าน ตอบข้อสงสัย หรือให้ความช่วยเหลือ</li>
              <li>เพื่อปรับปรุงและพัฒนาคุณภาพของบริการของเรา</li>
              <li>เพื่อทำการตลาดและส่งเสริมการขาย แจ้งข่าวสาร สิทธิพิเศษ และโปรโมชั่นที่เกี่ยวข้อง (โดยได้รับความยินยอมจากท่าน)</li>
              <li>เพื่อปฏิบัติตามกฎหมาย ข้อบังคับ หรือคำสั่งของหน่วยงานรัฐที่มีอำนาจ</li>
              <li>เพื่อป้องกันการทุจริต หรือรักษาความปลอดภัยของระบบและบริการ</li>
            </ul>

            <h2 className="mt-4">3.  การเปิดเผยข้อมูลส่วนบุคคลแก่บุคคลที่สาม</h2>
            <p>เราอาจเปิดเผยข้อมูลส่วนบุคคลของท่านให้แก่บุคคลภายนอกภายใต้ขอบเขตของกฎหมาย ดังนี้:</p>
            <ul className="list-disc pl-6 marker:text-slate-500">
              <li>ผู้ให้บริการภายนอก: เช่น ผู้ให้บริการระบบคลาวด์, ผู้ให้บริการระบบชำระเงิน, บริษัทขนส่ง, ที่ปรึกษาด้านต่างๆ ที่จำเป็นต่อการให้บริการ</li>
              <li>พันธมิตรทางธุรกิจ: ในกรณีที่ท่านให้ความยินยอมในการรับข้อเสนอหรือบริการจากพันธมิตรของเรา</li>
              <li>หน่วยงานราชการหรือหน่วยงานกำกับดูแล: เมื่อมีกฎหมายกำหนดหรือมีคำสั่งให้เปิดเผยข้อมูล</li>
            </ul>
            <p>เราจะดูแลให้บุคคลที่สามที่ได้รับข้อมูลจากเรามีการคุ้มครองข้อมูลส่วนบุคคลของท่านอย่างเหมาะสมและเป็นไปตามที่กฎหมายกำหนด</p>

            <h2 className="mt-4">4. ระยะเวลาในการเก็บรักษาข้อมูล</h2>
            <p>เราจะเก็บรักษาข้อมูลส่วนบุคคลของท่านไว้ในระยะเวลาเท่าที่จำเป็นเพื่อบรรลุวัตถุประสงค์ที่ระบุไว้ในนโยบายนี้ และตามที่กฎหมายกำหนด หลังจากหมดความจำเป็น เราจะดำเนินการลบ ทำลาย หรือทำให้ข้อมูลนั้นไม่สามารถระบุตัวตนของท่านได</p>

            <h2 className="mt-4">5. สิทธิของเจ้าของข้อมูลส่วนบุคคล</h2>
            <p>ท่านมีสิทธิตามพระราชบัญญัติคุ้มครองข้อมูลส่วนบุคคล ดังนี้:</p>
            <ul className="list-disc pl-6 marker:text-slate-500">
              <li>สิทธิในการเข้าถึง: ขอเข้าถึงและขอรับสำเนาข้อมูลส่วนบุคคลของท่าน</li>
              <li>สิทธิในการแก้ไข: ขอแก้ไขข้อมูลส่วนบุคคลของท่านให้ถูกต้องและเป็นปัจจุบัน</li>
              <li>สิทธิในการลบหรือทำลาย: ขอให้เราลบ ทำลาย หรือทำให้ข้อมูลไม่สามารถระบุตัวตนได้</li>
              <li>สิทธิในการระงับการใช้: ขอให้เราระงับการใช้ข้อมูลส่วนบุคคลของท่าน</li>
              <li>สิทธิในการคัดค้าน: คัดค้านการเก็บรวบรวม ใช้ หรือเปิดเผยข้อมูลส่วนบุคคล</li>
              <li>สิทธิในการถอนความยินยอม: ถอนความยินยอมที่เคยให้ไว้ได้ทุกเมื่อ (การถอนความยินยอมไม่ส่งผลกระทบต่อการประมวลผลข้อมูลที่ได้ให้ความยินยอมไปแล้ว)</li>
              <li>สิทธิในการโอนย้ายข้อมูล: ขอรับข้อมูลของท่านในรูปแบบที่สามารถอ่านหรือใช้งานโดยทั่วไปได้ด้วยเครื่องมือหรืออุปกรณ์ที่ทำงานได้โดยอัตโนมัติ</li>
            </ul>
            <p>หากท่านประสงค์จะใช้สิทธิดังกล่าว โปรดติดต่อเราตามช่องทางในข้อ 8</p>

            <h2 className="mt-2">6. การใช้คุกกี้ (Cookies)</h2>
            <p>เรามีการใช้คุกกี้เพื่อปรับปรุงประสบการณ์การใช้งานเว็บไซต์และบริการของเรา คุกกี้คือไฟล์ข้อความขนาดเล็กที่ถูกจัดเก็บบนคอมพิวเตอร์หรืออุปกรณ์ของท่าน ท่านสามารถตั้งค่าเบราว์เซอร์เพื่อปฏิเสธการใช้คุกกี้ได้ แต่การกระทำดังกล่าวอาจส่งผลให้ท่านไม่สามารถใช้บริการบางอย่างของเราได้อย่างเต็มประสิทธิภาพ</p>

            <h2 className="mt-2">7. การรักษาความปลอดภัยของข้อมูล</h2>
            <p>เรามีมาตรการรักษาความปลอดภัยทางเทคนิคและเชิงองค์กรที่เหมาะสม เพื่อป้องกันการเข้าถึง การใช้ การเปลี่ยนแปลง การเปิดเผย หรือการทำลายข้อมูลส่วนบุคคลโดยไม่ได้รับอนุญาต</p>

            <h2 className="mt-2">8. ช่องทางการติดต่อ</h2>
            <p>หากท่านมีข้อสงสัยเกี่ยวกับนโยบายความเป็นส่วนตัวฉบับนี้ หรือต้องการใช้สิทธิในฐานะเจ้าของข้อมูลส่วนบุคคล โปรดติดต่อเราได้ที่:</p>
          </div>
        );
      case "account":
        return <div className="prose prose-lg max-w-none text-[#736862]"><h1>บัญชีผู้ใช้</h1></div>;
      case "plans-billing":
        return <div className="prose prose-lg max-w-none text-[#736862]"><h1>แผนบริการ การชำระเงิน</h1></div>;
      case "permitted-use":
        return <div className="prose prose-lg max-w-none text-[#736862]"><h1>การใช้งานที่อนุญาต</h1></div>;
      case "user-content":
        return <div className="prose prose-lg max-w-none text-[#736862]"><h1>เนื้อหาของผู้ใช้</h1></div>;
      default:
        return null;
    }
  };

  const renderContentTermsMoblie = () => {
    return (
      <div className="prose prose-lg max-w-none text-[#736862]">
        <h1>1. Acceptance of Terms</h1>
        <p>You may not use the service for unlawful purposes or cause harm</p>

        <h1 className="mt-4">2. Use of Service</h1>
        <ul className="list-disc pl-6 marker:text-[#736862]">
          <li>You must provide accurate information</li>
          <li>Usage Data: Logs, cookies, browsing behavior</li>
        </ul>

        <h1 className="mt-4">3. User Accounts</h1>
        <ul className="list-disc pl-6 marker:text-[#736862]">
          <li>You are responsible for keeping your password confidential</li>
          <li>Any activity under your account is your responsibility</li>
        </ul>

        <h1 className="mt-4">4. User-Generated Content</h1>
        <ul className="list-disc pl-6 marker:text-[#736862]">
          <li>You retain ownership of your content</li>
          <li>By uploading, you grant us permission to display or use it for service improvement</li>
        </ul>

        <h1 className="mt-4">5. Limitation of Liability</h1>
        <ul className="list-disc pl-6 marker:text-[#736862]">
          <li>We are not liable for damages caused by misuse or service downtime</li>
          <li>Service may be temporarily suspended for maintenance</li>
        </ul>

        <h1 className="mt-4">6. Modification of Terms</h1>
        <p>We may update these Terms and will inform users prior to enforcement.</p>

        <h1 className="mt-4">7. Governing Law</h1>
        <p>These Terms are governed by the laws of Thailand.</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto pb-24 scroll-smooth">
      <div className="md:hidden top-0 z-40 backdrop-blur px-3 py-8 flex items-center justify-between">
        <button
          onClick={() => (history.length > 1 ? history.back() : window.scrollTo({ top: 0, behavior: "smooth" }))}
          className="inline-flex items-center gap-1 text-[#27272A]"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>

        <Button
          className="text-[#F24822] bg-[#FEE4D6] hover:bg-[#FEE4D6] focus:ring-0 font-semibold"
          onClick={() => onSwitchTab?.(activeTab === "privacy" ? "terms" : "privacy")}
        >
          {activeTab === "privacy" ? "Term & Condition" : "Privacy Policy"}
        </Button>

        {onSwitchTab && (
          <button
            onClick={() => onSwitchTab(activeTab === "privacy" ? "terms" : "privacy")}
            className="rounded-full bg-[#FFE8E1] text-[#F24822] px-4 py-1.5 text-sm font-medium"
          >
            {activeTab === "privacy" ? "Term & Condition" : "Privacy Policy"}
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-[260px_minmax(0,1fr)]">
        <aside className="hidden md:block md:sticky md:top-20 self-start">
          <nav className="flex flex-col gap-2">
            {tabLabel.map((tab) => {
              const active = current === tab.value;
              return (
                <a
                  key={tab.value}
                  href={`#${tab.value}`}
                  onClick={onClickNav(tab.value)}
                  className={[
                    "w-full justify-start text-base font-medium rounded-[8px] px-4 py-2 transition-colors",
                    active
                      ? "bg-[#FFE8E1] text-[#F24822] font-bold"
                      : "text-slate-700 hover:bg-black/[0.03] dark:hover:bg-white/[0.05]",
                  ].join(" ")}
                >
                  {tab.label}
                </a>
              );
            })}
          </nav>
        </aside>

        <main className="flex-1">
          <div className="md:hidden mb-6">
            <h1 className="flex items-center gap-2 text-2xl font-semibold text-[#212121]">
              <Image src="/images/logo.png" alt="logo" height={40} width={40} />
              {activeTab === "privacy" ? "Privacy Policy" : "Terms & Conditions"}
            </h1>
          </div>

          <div className="hidden md:block space-y-16">
            {tabLabel.map((tab) => (
              <section
                key={tab.value}
                id={tab.value}
                ref={(el) => { sectionRefs.current[tab.value] = el; }}
                className="scroll-mt-28 px-4"
              >
                {activeTab === "privacy"
                  ? renderContentPrivacy(tab.value)
                  : renderContentTerms(tab.value)}
              </section>
            ))}
          </div>

          <div className="block md:hidden px-4">
            {activeTab === "privacy"
              ? renderContentPrivacyMoblie()
              : renderContentTermsMoblie()}
          </div>
        </main>

      </div>
    </div>
  );
}
