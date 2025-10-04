import { FeatureItem } from "@/components/shared/types";
import {
  Megaphone,
  Users,
  LayoutDashboard,
  PanelBottomOpen,
  Calendar,
  Package,
  IdCard,
  FileUp,
  Check,
  Bot,
  CreditCard,
  BookCopy,
  Network,
  ShoppingBag,
  File,
  Sticker
} from "lucide-react";

export const FEATURES: FeatureItem[] = [
  {
    title: "รวมแชท",
    href: "/features",
    icon: <PanelBottomOpen />,
    desc: "รายละเอียดระบบว่าช่วยยังไง",
  },
  {
    title: "บอร์ดแคช",
    href: "/features",
    icon: <Megaphone />,
    desc: "รายละเอียดระบบว่าช่วยยังไง",
  },
  {
    title: "รวมออร์เดอร์",
    href: "/features",
    icon: <LayoutDashboard />,
    desc: "รายละเอียดระบบว่าช่วยยังไง",
  },
  {
    title: "นัดหมาย",
    href: "/features",
    icon: <Calendar />,
    desc: "รายละเอียดระบบว่าช่วยยังไง",
  },
  {
    title: "จัดการคลัง",
    href: "/features",
    icon: <Package />,
    desc: "รายละเอียดระบบว่าช่วยยังไง",
    badge: "ใหม่",
  },
  {
    title: "จัดการสมาชิก",
    href: "/features",
    icon: <Users />,
    desc: "รายละเอียดระบบว่าช่วยยังไง",
  },
  {
    title: "สะสมแต้ม",
    href: "/features",
    icon: <IdCard />,
    desc: "รายละเอียดระบบว่าช่วยยังไง",
  },
  {
    title: "เอกสาร",
    href: "/features",
    icon: <FileUp />,
    desc: "รายละเอียดระบบว่าช่วยยังไง",
  },
  {
    title: "เช็คสลิป",
    href: "/features",
    icon: <Check />,
    desc: "รายละเอียดระบบว่าช่วยยังไง",
  },
  {
    title: "บอทตอบแชท",
    href: "/features",
    icon: <Bot />,
    desc: "รายละเอียดระบบว่าช่วยยังไง",
  },
  {
    title: "คูปอง",
    href: "/features",
    icon: <CreditCard />,
    desc: "รายละเอียดระบบว่าช่วยยังไง",
  },
  {
    title: "AI",
    href: "/features",
    icon: <BookCopy />,
    desc: "รายละเอียดระบบว่าช่วยยังไง",
  },
  {
    title: "Affiliate",
    href: "/features",
    icon: <Network />,
    desc: "รายละเอียดระบบว่าช่วยยังไง",
  },
  {
    title: "POS",
    href: "/features",
    icon: <ShoppingBag />,
    desc: "รายละเอียดระบบว่าช่วยยังไง",
  },
  {
    title: "แบบฟอร์ม",
    href: "/features",
    icon: <File />,
    desc: "รายละเอียดระบบว่าช่วยยังไง",
  },
  {
    title: "รีวิว",
    href: "/features",
    icon: <Sticker />,
    desc: "รายละเอียดระบบว่าช่วยยังไง",
  },
];
