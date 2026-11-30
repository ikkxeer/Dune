import { ImageResponse } from "next/og";
import { DEFAULT_LOCALE, LOCALES, isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionary";

export const alt = "DUNE — Arrakis";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateImageMetadata() {
  return [{ id: "og", alt, size, contentType }];
}

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

/** Social card: the sun over a dune crest and the project's own wordmark. */
export default async function OpenGraphImage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang: raw } = await params;
  const dict = getDictionary(isLocale(raw) ? raw : DEFAULT_LOCALE);
  const glyphs = [
    { x: 0, d: "M0 0H44L74 26V74L44 100H0ZM14 14V86H38L60 68V32L38 14Z", rule: "evenodd" as const },
    { x: 114, d: "M0 0H14V74L26 86H48L60 74V0H74V80L52 100H22L0 80Z", rule: "nonzero" as const },
    { x: 228, d: "M0 0H16L58 66V0H74V100H58L16 34V100H0Z", rule: "nonzero" as const },
    { x: 342, d: "M0 0H60V14H14V43H48V57H14V86H60V100H0Z", rule: "nonzero" as const },
  ];
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", position: "relative", background: "linear-gradient(180deg,#8d7a63 0%,#c9a578 46%,#38281e 100%)" }}>
        <svg width="1200" height="630" viewBox="0 0 1200 630" style={{ position: "absolute", inset: 0 }}>
          <circle cx="880" cy="270" r="96" fill="#f2ece0" opacity="0.95" />
          <path d="M0 470 C180 400 300 420 470 450 S820 470 1200 380 V630 H0Z" fill="#a47a52" />
          <path d="M0 540 C220 480 380 520 560 540 S900 520 1200 480 V630 H0Z" fill="#38281e" />
          <path d="M0 600 C300 560 700 590 1200 560 V630 H0Z" fill="#080807" />
        </svg>
        <div style={{ position: "absolute", left: 72, top: 96, display: "flex", flexDirection: "column" }}>
          <div style={{ color: "#080807", fontSize: 22, letterSpacing: 10, display: "flex" }}>THE DESERT IS CALLING</div>
          <svg width="640" height="159" viewBox="0 0 402 100" style={{ marginTop: 28 }}>
            {glyphs.map((g, i) => (
              <path key={i} d={g.d} transform={`translate(${g.x} 0)`} fillRule={g.rule} fill="#f2ece0" />
            ))}
          </svg>
          <div style={{ color: "#f2ece0", fontSize: 24, letterSpacing: 7, marginTop: 28, display: "flex" }}>ARRAKIS — {dict.disclaimer.short.toUpperCase()}</div>
        </div>
      </div>
    ),
    size,
  );
}
