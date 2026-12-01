import type { L } from "./types";

export interface FilmImage {
  base: string;
  width: number;
  height: number;
  widths: number[];
  focal: [number, number];
  description: L;
  credit: string;
  sourceUrl: string;
}

export const filmImages: Record<string, FilmImage> = {
  "paul-at-sunrise": {
    base: "/images/film/paul-at-sunrise",
    width: 1600,
    height: 900,
    widths: [640, 960, 1600],
    focal: [0.51, 0.53],
    description: {
      es: "Paul Atreides camina de frente, recortado contra el sol bajo de Arrakis.",
      en: "Paul Atreides walks toward the camera, silhouetted against the low Arrakis sun.",
    },
    credit: "Dune: Part Two · Warner Bros. Pictures",
    sourceUrl: "https://www.gq.com/story/weird-dune-sequels",
  },
  "paul-in-the-erg": {
    base: "/images/film/paul-in-the-erg",
    width: 1600,
    height: 900,
    widths: [640, 960, 1600],
    focal: [0.54, 0.58],
    description: {
      es: "La figura de Paul atraviesa una sucesión de dunas doradas y rojizas.",
      en: "Paul crosses a field of golden dunes and rust-red shadows.",
    },
    credit: "Dune (2021) · Warner Bros. Pictures",
    sourceUrl: "https://www.xtrafondos.com/en/wallpaper/3840x2160/9264-timothee-chalamet-in-dune.html",
  },
  "chani-in-the-rocks": {
    base: "/images/film/chani-in-the-rocks",
    width: 1199,
    height: 793,
    widths: [640, 960, 1199],
    focal: [0.40, 0.31],
    description: {
      es: "Chani aguarda entre las rocas de Arrakis, con destiltraje y los ojos azules del Ibad.",
      en: "Chani waits among the rocks of Arrakis, wearing a stillsuit with her blue Eyes of Ibad.",
    },
    credit: "Dune (2021) · Warner Bros. Pictures",
    sourceUrl: "https://www.fotogramas.es/noticias-cine/a32169870/dune-zendaya-imagen-instagram/",
  },
};
