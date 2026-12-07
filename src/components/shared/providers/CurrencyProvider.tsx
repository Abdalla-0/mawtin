"use client";

import { createContext, useContext } from "react";
import { formatCurrency } from "@/lib/utils";

const CurrencyContext = createContext<string>("EGP");

export function CurrencyProvider({
  currency,
  children,
}: {
  currency?: string | null;
  children: React.ReactNode;
}) {
  return (
    <CurrencyContext.Provider value={currency || "EGP"}>
      {children}
    </CurrencyContext.Provider>
  );
}

export function useCurrency() {
  const currency = useContext(CurrencyContext);
  return (amount: number) => formatCurrency(amount, currency);
}
