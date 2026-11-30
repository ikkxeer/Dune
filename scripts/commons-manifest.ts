/**
 * Curated list of Wikimedia Commons files processed by `scripts/fetch-commons.ts`.
 *
 * - `title`: exact Commons file title (with or without the "File:" prefix).
 * - `focal`: point of interest in the ORIGINAL image, normalised 0..1 (face centre for portraits).
 *   The generated asset exposes the focal point re-computed relative to the cropped output.
 * - `zoom`: optional crop tightening (1 = largest crop of the target aspect that fits; 2 = half of it).
 * - `aspect`: optional landscape aspect ratio (width / height). Defaults to the source aspect clamped to 16:9…21:9.
 *
 * Only Public domain, CC0, CC BY and CC BY-SA files are accepted; the license is verified on every run.
 */
import type { L } from "../src/content/types.ts";

export type AssetKind = "portrait" | "landscape";

export interface ManifestEntry {
  id: string;
  title: string;
  kind: AssetKind;
  focal: [number, number];
  zoom?: number;
  aspect?: number;
  description: L;
}

export const manifest: ManifestEntry[] = [
  /* ───────────────────────────── Cast ───────────────────────────── */
  {
    id: "actor-timothee-chalamet",
    title: "File:Timothée Chalamet-63541 (cropped).jpg",
    kind: "portrait",
    focal: [0.46, 0.4],
    description: {
      es: "Timothée Chalamet en la Berlinale (2025)",
      en: "Timothée Chalamet at the Berlin International Film Festival (2025)",
    },
  },
  {
    id: "actor-zendaya",
    title: "File:Zendaya-byPhilipRomano.jpg",
    kind: "portrait",
    focal: [0.42, 0.33],
    description: {
      es: "Zendaya en el estreno de «La odisea» en Nueva York (2026)",
      en: "Zendaya at the New York premiere of “The Odyssey” (2026)",
    },
  },
  {
    id: "actor-rebecca-ferguson",
    title: "File:Rebecca Ferguson at 82nd Venice International Film Festival-1 (cropped) (cropped).jpg",
    kind: "portrait",
    focal: [0.51, 0.23],
    zoom: 1.2,
    description: {
      es: "Rebecca Ferguson en el 82.º Festival Internacional de Cine de Venecia (2025)",
      en: "Rebecca Ferguson at the 82nd Venice International Film Festival (2025)",
    },
  },
  {
    id: "actor-oscar-isaac",
    title: "File:Oscar Isaac at 82nd Venice International Film Festival-1 (cropped).jpg",
    kind: "portrait",
    focal: [0.5, 0.37],
    description: {
      es: "Oscar Isaac en el 82.º Festival Internacional de Cine de Venecia (2025)",
      en: "Oscar Isaac at the 82nd Venice International Film Festival (2025)",
    },
  },
  {
    id: "actor-jason-momoa",
    title: "File:Jason Momoa (43055621224) (cropped).jpg",
    kind: "portrait",
    focal: [0.47, 0.36],
    description: {
      es: "Jason Momoa en la San Diego Comic-Con (2018)",
      en: "Jason Momoa at San Diego Comic-Con (2018)",
    },
  },
  {
    id: "actor-josh-brolin",
    title: "File:Josh Brolin TIFF 2025 (cropped).jpg",
    kind: "portrait",
    focal: [0.48, 0.4],
    description: {
      es: "Josh Brolin en el Festival Internacional de Cine de Toronto (2025)",
      en: "Josh Brolin at the Toronto International Film Festival (2025)",
    },
  },
  {
    id: "actor-javier-bardem",
    title: "File:MJK 71654 Javier Bardem (The Roads Not Taken, Berlinale 2020).jpg",
    kind: "portrait",
    focal: [0.55, 0.4],
    description: {
      es: "Javier Bardem en la Berlinale, presentando «The Roads Not Taken» (2020)",
      en: "Javier Bardem at the Berlinale, presenting “The Roads Not Taken” (2020)",
    },
  },
  {
    id: "actor-austin-butler",
    title: "File:Austin Butler at the 2025 Cannes Film Festival 02.jpg",
    kind: "portrait",
    focal: [0.52, 0.45],
    description: {
      es: "Austin Butler en el Festival de Cannes (2025)",
      en: "Austin Butler at the Cannes Film Festival (2025)",
    },
  },
  {
    id: "actor-stellan-skarsgard",
    title: "File:Stellan Skarsgård-9707 (cropped).jpg",
    kind: "portrait",
    focal: [0.52, 0.45],
    description: {
      es: "Stellan Skarsgård en el Festival de Cannes (2025)",
      en: "Stellan Skarsgård at the Cannes Film Festival (2025)",
    },
  },
  {
    id: "actor-dave-bautista",
    title: "File:Batista in March 2019.jpg",
    kind: "portrait",
    focal: [0.5, 0.35],
    description: {
      es: "Dave Bautista en un coloquio sobre «Stuber» (2019)",
      en: "Dave Bautista at a “Stuber” Q&A (2019)",
    },
  },
  {
    id: "actor-florence-pugh",
    title: "File:Florence Pugh at the 2024 Toronto International Film Festival 13.jpg",
    kind: "portrait",
    focal: [0.483, 0.122],
    zoom: 3.4,
    description: {
      es: "Florence Pugh en el Festival Internacional de Cine de Toronto (2024)",
      en: "Florence Pugh at the Toronto International Film Festival (2024)",
    },
  },
  {
    id: "actor-christopher-walken",
    title: "File:Christopher Walken receiving r7al 2018 Honorary Award.jpg",
    kind: "portrait",
    focal: [0.66, 0.373],
    zoom: 2,
    description: {
      es: "Christopher Walken recibe el premio honorífico de los Rencontres 7e Art Lausanne (2018)",
      en: "Christopher Walken receiving the Rencontres 7e Art Lausanne honorary award (2018)",
    },
  },
  {
    id: "actor-charlotte-rampling",
    title: 'File:Actress Charlotte Rampling At the premiere of the movie "45 Years".jpg',
    kind: "portrait",
    focal: [0.43, 0.27],
    zoom: 1.5,
    description: {
      es: "Charlotte Rampling en la Berlinale, en el estreno de «45 años» (2015)",
      en: "Charlotte Rampling at the Berlinale premiere of “45 Years” (2015)",
    },
  },

  /* ───────────────────────────── Crew & author ───────────────────────────── */
  {
    id: "person-denis-villeneuve",
    title: "File:DVilleneuveRFH121024 (12 of 23) (54061976489) (cropped).jpg",
    kind: "portrait",
    focal: [0.5, 0.35],
    description: {
      es: "Denis Villeneuve en el Royal Festival Hall de Londres (2024)",
      en: "Denis Villeneuve at the Royal Festival Hall, London (2024)",
    },
  },
  {
    id: "person-hans-zimmer",
    title: "File:Hans Zimmer (44901041201).jpg",
    kind: "portrait",
    focal: [0.5, 0.3],
    description: {
      es: "Hans Zimmer en el Festival Internacional de Cine de Toronto (2018)",
      en: "Hans Zimmer at the Toronto International Film Festival (2018)",
    },
  },
  {
    id: "person-greig-fraser",
    title: "File:Greig Fraser.jpg",
    kind: "portrait",
    focal: [0.5, 0.35],
    description: {
      es: "Greig Fraser en el Festival Internacional de Cine de Santa Bárbara (2022)",
      en: "Greig Fraser at the Santa Barbara International Film Festival (2022)",
    },
  },
  {
    id: "person-frank-herbert",
    title: "File:Frank Herbert 1984.jpg",
    kind: "portrait",
    focal: [0.5, 0.4],
    description: {
      es: "Frank Herbert, autor de «Dune», en una fotografía promocional (1984)",
      en: "Frank Herbert, author of “Dune”, in a publicity photograph (1984)",
    },
  },

  /* ───────────────────────────── Places ───────────────────────────── */
  {
    id: "wadi-rum-1",
    title: "File:Wadi Rum BW 16.JPG",
    kind: "landscape",
    focal: [0.5, 0.5],
    description: {
      es: "Desierto de Wadi Rum, Jordania (2009)",
      en: "Wadi Rum desert, Jordan (2009)",
    },
  },
  {
    id: "wadi-rum-2",
    title: "File:Wadi rum desert.jpg",
    kind: "landscape",
    focal: [0.5, 0.5],
    description: {
      es: "Arena y formaciones rocosas en Wadi Rum, Jordania (2017)",
      en: "Sand and rock formations in Wadi Rum, Jordan (2017)",
    },
  },
  {
    id: "wadi-rum-3",
    title: "File:Wadi Rum BW 7.JPG",
    kind: "landscape",
    focal: [0.5, 0.5],
    description: {
      es: "Vista panorámica de Wadi Rum, Jordania (2009)",
      en: "Panoramic view of Wadi Rum, Jordan (2009)",
    },
  },
  {
    id: "liwa-dunes-1",
    title: "File:Liwa Desert Dune.jpg",
    kind: "landscape",
    focal: [0.5, 0.5],
    description: {
      es: "Dunas del desierto de Liwa, Abu Dabi (2017)",
      en: "Dunes of the Liwa desert, Abu Dhabi (2017)",
    },
  },
  {
    id: "liwa-dunes-2",
    title: "File:Liwa Desert in Abu Dhabi.jpg",
    kind: "landscape",
    focal: [0.5, 0.5],
    description: {
      es: "Dunas del desierto de Liwa, en el borde del Rub al-Jali, Abu Dabi (2017)",
      en: "Liwa desert dunes on the edge of the Rub' al Khali, Abu Dhabi (2017)",
    },
  },
  {
    id: "desert-night",
    title: "File:Night Panorama in Wadi Rum.jpg",
    kind: "landscape",
    focal: [0.5, 0.5],
    description: {
      es: "Cielo estrellado sobre el desierto de Wadi Rum, Jordania (2020)",
      en: "Starry sky over the Wadi Rum desert, Jordan (2020)",
    },
  },
  {
    id: "stad-norway",
    title: "File:Hoddevika-mosekleivhornet-stad-tunliweb.jpg",
    kind: "landscape",
    focal: [0.5, 0.5],
    description: {
      es: "Bahía de Hoddevika en la península de Stad, Noruega (2019)",
      en: "Hoddevika bay on the Stad peninsula, Norway (2019)",
    },
  },
  {
    id: "brion-tomb",
    title: "File:Tomba Brion Arch. Carlo Scarpa 17.jpg",
    kind: "landscape",
    focal: [0.5, 0.5],
    description: {
      es: "Tumba Brion de Carlo Scarpa en Altivole, Italia (2025)",
      en: "Carlo Scarpa's Brion tomb in Altivole, Italy (2025)",
    },
  },
  {
    id: "brutalist-1",
    title: "File:Telekom Srbija TK centar 1.jpg",
    kind: "landscape",
    focal: [0.5, 0.5],
    description: {
      es: "Edificio brutalista de Telekom Srbija en Belgrado, Serbia (2023)",
      en: "Brutalist Telekom Srbija building in Belgrade, Serbia (2023)",
    },
  },
  {
    id: "brutalist-2",
    title: "File:Barbican Estate City of London 2026 07.jpg",
    kind: "landscape",
    focal: [0.5, 0.5],
    description: {
      es: "Conjunto brutalista del Barbican en la City de Londres (2026)",
      en: "The brutalist Barbican Estate in the City of London (2026)",
    },
  },
];
