import { BILLING_MULTIPLIER } from "./data";
import type { BillingKey } from "./types";

export function formatPrice(n: number) {
    return n.toLocaleString();
}

export function pricePerMonth(base: number, billing: BillingKey) {
    if (base === 0) return { text: "—", per: "" };
    const mult = BILLING_MULTIPLIER[billing] ?? 1;
    const per = Math.round(base * mult);
    return { text: formatPrice(per), per: "/เดือน" };
}
