export const SITE = {
  name: "DUNE — Arrakis",
  shortName: "DUNE",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://dune-arrakis.vercel.app").replace(/\/+$/, ""),
  themeColor: "#080807",
  /** Key used to remember that the cinematic intro has already been seen in this session. */
  introSessionKey: "dune:intro-seen",
} as const;

/** Design tokens mirrored from globals.css for use inside WebGL / canvas code. */
export const PALETTE = {
  void: "#080807",
  sand: "#c2a477",
  beige: "#e8d9be",
  umber: "#38281e",
  spice: "#ce7138",
  gold: "#a98b55",
  bone: "#f2ece0",
  ibad: "#638eb5",
} as const;
