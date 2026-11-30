import { cache } from "react";
import type { Lang } from "./types";
import { localize } from "./localize";
import { universe } from "./universe";
import { planets, arrakisLocations, arrakisDossier } from "./planets";
import { characters } from "./characters";
import { factions } from "./factions";
import { technology } from "./technology";
import { sandworm } from "./sandworm";
import { spice } from "./spice";
import { films } from "./films";
import { timeline } from "./timeline";
import { lexicon } from "./lexicon";
import { archiveCards } from "./archive";
import { galleryItems } from "./gallery";

export const getArchive = cache((lang: Lang) => ({
  archiveCards: localize(archiveCards, lang),
  lexicon: localize(lexicon, lang),
}));

/** All editorial content for one language. Only the active language is serialised to the client. */
export const getBundle = cache((lang: Lang) => ({
  universe: localize(universe, lang),
  planets: localize(planets, lang),
  arrakisLocations: localize(arrakisLocations, lang),
  arrakisDossier: localize(arrakisDossier, lang),
  characters: localize(characters, lang),
  factions: localize(factions, lang),
  technology: localize(technology, lang),
  sandworm: localize(sandworm, lang),
  spice: localize(spice, lang),
  films: localize(films, lang),
  timeline: localize(timeline, lang),
  ...getArchive(lang),
  gallery: localize(galleryItems, lang),
}));

export type Bundle = ReturnType<typeof getBundle>;
