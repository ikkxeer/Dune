"use client";

import { createContext, useContext, type ReactNode } from "react";
import type { Bundle } from "@/content/bundle";

const BundleContext = createContext<Bundle | null>(null);

export function BundleProvider({ bundle, children }: { bundle: Bundle; children: ReactNode }) {
  return <BundleContext.Provider value={bundle}>{children}</BundleContext.Provider>;
}

export function useBundle(): Bundle {
  const value = useContext(BundleContext);
  if (!value) throw new Error("useBundle must be used inside <BundleProvider>");
  return value;
}
