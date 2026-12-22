"use client";

import { useCurrency } from "@/components/currency/CurrencyProvider";

type CurrencyNoteProps = {
  className?: string;
};

export default function CurrencyNote({ className }: CurrencyNoteProps) {
  const { currency } = useCurrency();
  if (currency !== "USD") return null;
  return <p className={className}>Prices shown in USD for international visitors. Billed in USD.</p>;
}
