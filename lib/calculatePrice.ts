import { currencyRates, regionalMultiplier } from "./pricingMatrix";

export function calculatePrice(
  base: number,
  currency: keyof typeof currencyRates,
  annual: boolean
) {
  let price = base;

  if (annual) {
    price = price * 12 * 0.8;
  }

  price =
    price *
    currencyRates[currency] *
    regionalMultiplier[currency];

  return Math.round(price);
}