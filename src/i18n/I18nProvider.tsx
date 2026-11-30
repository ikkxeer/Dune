"use client";

import { createContext, useContext, type ReactNode } from "react";
import type { Lang } from "@/content/types";
import type { Dictionary } from "./dictionary";

interface I18nValue {
  lang: Lang;
  dict: Dictionary;
}

const I18nContext = createContext<I18nValue | null>(null);

export function I18nProvider({ lang, dict, children }: I18nValue & { children: ReactNode }) {
  return <I18nContext.Provider value={{ lang, dict }}>{children}</I18nContext.Provider>;
}

export function useI18n(): I18nValue {
  const value = useContext(I18nContext);
  if (!value) throw new Error("useI18n must be used inside <I18nProvider>");
  return value;
}
