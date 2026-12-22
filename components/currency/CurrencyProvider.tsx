"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { getCurrencyForVisitor, type CurrencyCode } from "@/lib/currency";

type CurrencyContextValue = {
  currency: CurrencyCode;
};

const CurrencyContext = createContext<CurrencyContextValue>({ currency: "INR" });

export function CurrencyProvider({ children }: { children: ReactNode }) {
  const [currency, setCurrency] = useState<CurrencyCode>("INR");

  useEffect(() => {
    setCurrency(getCurrencyForVisitor());
  }, []);

  return <CurrencyContext.Provider value={{ currency }}>{children}</CurrencyContext.Provider>;
}

export function useCurrency(): CurrencyContextValue {
  return useContext(CurrencyContext);
}
