export const PLAN = { name: "Pro Plan", price: 49 };
export const COUPONS = { SAVE10: 0.1 };

export function computeTotal(price, code) {
  const rate = COUPONS[(code || "").trim().toUpperCase()] || 0;
  const discount = price * rate;
  // BUG: discount is added instead of subtracted
  return +(price + discount).toFixed(2);
}
