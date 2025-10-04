export type BillingKey = "quarter" | "half" | "year";
export type PlanKey = "free" | "basic" | "pro" | "ultra" | "enterprise";

export type Plan = {
  key: PlanKey;
  name: string;
  desc: string;
  basePrice: number;
  ctaText: string;
  freeText?: string;
  highlight?: boolean;
  tag?: string;
  features: string[];
  extra?: string;
};
