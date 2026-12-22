"use client";

import { useCurrency } from "@/components/currency/CurrencyProvider";

type PriceProps = {
  inr: string;
  usd?: string;
  className?: string;
};

export default function Price({ inr, usd, className }: PriceProps) {
  const { currency } = useCurrency();
  const value = currency === "USD" && usd ? usd : inr;
  return <span className={className}>{value}</span>;
}
