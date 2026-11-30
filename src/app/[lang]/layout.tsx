import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, IBM_Plex_Mono, Manrope, Syncopate } from "next/font/google";
import type { ReactNode } from "react";
import { SITE } from "@/config/site";
import { DEFAULT_LOCALE, LOCALES, LOCALE_TAGS, isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionary";
import { I18nProvider } from "@/i18n/I18nProvider";
import type { Lang } from "@/content/types";
import "../globals.css";

const display = Syncopate({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-syncopate", display: "swap" });
const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});
const sans = Manrope({ subsets: ["latin"], variable: "--font-manrope", display: "swap" });
const mono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-plex-mono", display: "swap" });

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

export const viewport: Viewport = {
  themeColor: SITE.themeColor,
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang: raw } = await params;
  const lang: Lang = isLocale(raw) ? raw : DEFAULT_LOCALE;
  const dict = getDictionary(lang);
  return {
    metadataBase: new URL(SITE.url),
    title: { default: dict.meta.title, template: `%s · ${SITE.shortName}` },
    description: dict.meta.description,
    keywords: dict.meta.keywords.split(", "),
    applicationName: SITE.name,
    authors: [{ name: "DUNE — fan-made" }],
    alternates: {
      canonical: `/${lang}`,
      languages: Object.fromEntries(LOCALES.map((l) => [l, `/${l}`])),
    },
    openGraph: {
      type: "website",
      siteName: SITE.name,
      title: dict.meta.title,
      description: dict.meta.description,
      url: `/${lang}`,
      locale: LOCALE_TAGS[lang].og,
      alternateLocale: LOCALES.filter((l) => l !== lang).map((l) => LOCALE_TAGS[l].og),
    },
    twitter: { card: "summary_large_image", title: dict.meta.title, description: dict.meta.description },
    robots: { index: true, follow: true },
  };
}

export default async function RootLayout({ children, params }: { children: ReactNode; params: Promise<{ lang: string }> }) {
  const { lang: raw } = await params;
  const lang: Lang = isLocale(raw) ? raw : DEFAULT_LOCALE;
  const dict = getDictionary(lang);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE.name,
    url: `${SITE.url}/${lang}`,
    inLanguage: LOCALE_TAGS[lang].html,
    description: dict.meta.description,
  };
  return (
    <html lang={LOCALE_TAGS[lang].html} className={`${display.variable} ${serif.variable} ${sans.variable} ${mono.variable}`} suppressHydrationWarning>
      <body className="bg-void text-bone antialiased">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:bg-bone focus:px-4 focus:py-2 focus:text-void">
          {dict.a11y.skip}
        </a>
        <I18nProvider lang={lang} dict={dict}>
          {children}
        </I18nProvider>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
