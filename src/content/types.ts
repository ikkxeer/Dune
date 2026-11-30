/**
 * Content contracts for the whole experience.
 *
 * Every user-facing string is a `L` (localized) object holding both languages.
 * Server components call `localize()` (see ./localize.ts) so that only the active
 * language is serialized to the client.
 */

export type Lang = "es" | "en";

/** Localized value. */
export interface L<T = string> {
  es: T;
  en: T;
}

/**
 * Where a piece of information comes from.
 * - `film`  → only stated/shown in Denis Villeneuve's films (2021, 2024).
 * - `novel` → only in Frank Herbert's novels (mainly *Dune*, 1965).
 * - `both`  → consistent in both.
 * - `interpretation` → visual/narrative interpretation created for this site.
 */
export type Canon = "film" | "novel" | "both" | "interpretation";

/**
 * Spoiler threshold of a piece of information. The visitor chooses how far they
 * have gone; anything above that level is concealed until explicitly revealed.
 * 0 → premise, safe for anyone.
 * 1 → reveals events of *Dune* (2021) / first half of the novel.
 * 2 → reveals events of *Dune: Part Two* (2024) / end of the novel.
 * 3 → reveals events of later novels (*Dune Messiah* onwards).
 */
export type SpoilerLevel = 0 | 1 | 2 | 3;

/** A paragraph that may be gated by spoilers. */
export interface Passage {
  text: L;
  spoiler: SpoilerLevel;
  canon: Canon;
}

/** Labelled fact (short value). */
export interface Fact {
  label: L;
  value: L;
  canon: Canon;
}

export type CharacterId =
  | "paul"
  | "chani"
  | "jessica"
  | "leto"
  | "duncan"
  | "gurney"
  | "stilgar"
  | "feyd"
  | "baron"
  | "rabban"
  | "irulan"
  | "shaddam"
  | "mohiam";

export type FactionId = "atreides" | "harkonnen" | "corrino" | "fremen" | "bene-gesserit" | "guild";

export type PlanetId = "arrakis" | "caladan" | "giedi-prime" | "kaitain" | "salusa-secundus";

export type FilmId = "dune-2021" | "dune-part-two" | "dune-part-three";

/** Visual mood used by posters, dossiers and backdrops. */
export type Mood = "desert" | "ocean" | "industrial" | "imperial" | "sisterhood" | "fremen";

export interface Palette {
  /** Background base. */
  bg: string;
  /** Main accent. */
  accent: string;
  /** Text colour on top of `bg`. */
  ink: string;
}

/* ───────────────────────────────── Characters ───────────────────────────────── */

export interface CharacterRelation {
  id: CharacterId;
  /** e.g. "Madre", "Mentor", "Rival". */
  label: L;
  spoiler: SpoilerLevel;
}

export interface Character {
  id: CharacterId;
  /** Canonical name, not translated (e.g. "Paul Atreides"). */
  name: string;
  /** Short title shown under the name. e.g. { es: "Heredero de la Casa Atreides", en: "Heir of House Atreides" } */
  epithet: L;
  /** Actor/actress in Villeneuve's films. */
  actor: string;
  faction: FactionId;
  homeworld: PlanetId | null;
  /** Films in which the character appears (Villeneuve's). */
  films: FilmId[];
  mood: Mood;
  palette: Palette;
  /** One or two sentences, spoiler-free. */
  summary: L;
  /** 2–4 passages of history, ordered chronologically, gated by spoilers. */
  history: Passage[];
  /** What drives them (spoiler 0 or 1). */
  motivations: Passage;
  relations: CharacterRelation[];
  /** Why they matter to the story. */
  significance: Passage;
  /** Relevant differences between Herbert's novel and the films, if any. */
  filmVsBook: Passage | null;
}

/* ───────────────────────────────── Factions ───────────────────────────────── */

export type RelationKind = "alliance" | "rivalry" | "manipulation" | "dependence" | "subjugation";

export interface FactionRelation {
  target: FactionId;
  kind: RelationKind;
  label: L;
  spoiler: SpoilerLevel;
}

export interface Faction {
  id: FactionId;
  name: L;
  /** e.g. "Gran Casa del Landsraad", "Orden religiosa". */
  kind: L;
  homeworld: PlanetId | null;
  /** Canonical heraldry/colours as described in the novels or seen in the films. */
  heraldry: Fact;
  palette: Palette & { secondary: string };
  /** One evocative line written for this site (original). */
  tagline: L;
  history: Passage;
  goals: Passage;
  philosophy: Passage;
  influence: Passage;
  keyFigures: CharacterId[];
  /** Additional notable members that are not in the characters list. */
  otherFigures: string[];
  relations: FactionRelation[];
}

/* ───────────────────────────────── Universe ───────────────────────────────── */

export interface UniverseChapter {
  id: string;
  /** Short kicker shown above the title (e.g. "Política"). */
  kicker: L;
  title: L;
  /** 60–110 words. */
  body: L;
  /** Optional side note (film vs novel nuance, terminology...). */
  aside: L | null;
  canon: Canon;
  /** Optional id of a Commons asset to show behind the text. */
  image: string | null;
}

export interface UniverseContent {
  intro: L;
  chapters: UniverseChapter[];
  /** Short glossary of key terms used across the site. */
  glossary: { term: string; definition: L }[];
}

/* ───────────────────────────────── Planets ───────────────────────────────── */

export interface Planet {
  id: PlanetId;
  name: string;
  /** Astronomical designation if canonical (e.g. "Canopus III"). Null otherwise. */
  designation: string | null;
  tagline: L;
  description: L;
  facts: Fact[];
  /** Who rules/controls it during the events of *Dune*. */
  rulers: L;
  palette: Palette & { secondary: string };
}

export type ArrakisLocationId = "arrakeen" | "shield-wall" | "sietch-tabr" | "polar" | "deep-desert" | "spice-fields";

export interface ArrakisLocation {
  id: ArrakisLocationId;
  name: L;
  /** Schematic latitude/longitude in degrees used to place the marker (visual interpretation). */
  lat: number;
  lon: number;
  summary: L;
  details: Fact[];
}

export type ArrakisDossierId = "ecology" | "climate" | "water" | "inhabitants" | "fauna" | "strategy" | "spice";

export interface ArrakisDossierEntry {
  id: ArrakisDossierId;
  title: L;
  body: L;
  canon: Canon;
}

/* ───────────────────────────────── Technology ───────────────────────────────── */

export type TechId =
  | "ornithopter"
  | "harvester"
  | "carryall"
  | "stillsuit"
  | "holtzman-shield"
  | "crysknife"
  | "thumper"
  | "navigation";

export interface TechHotspot {
  /** Must match the hotspot ids defined by the 3D model / diagram. */
  id: string;
  label: L;
  text: L;
}

export interface TechItem {
  id: TechId;
  name: L;
  category: L;
  summary: L;
  details: Passage[];
  hotspots: TechHotspot[];
  /** Present when the visual is a conceptual interpretation. */
  interpretationNote: L | null;
}

/* ───────────────────────────────── Sandworm & Spice ───────────────────────────────── */

export interface SequencePhase {
  id: string;
  kicker: L;
  title: L;
  body: L;
}

export interface TopicEntry {
  id: string;
  title: L;
  body: L;
  canon: Canon;
  spoiler: SpoilerLevel;
}

export interface SandwormContent {
  names: L;
  phases: SequencePhase[];
  topics: TopicEntry[];
}

export interface SpiceContent {
  intro: L;
  chapters: TopicEntry[];
  /** Attributed short quotation from the novel (exact wording) or null. */
  quote: { text: L; source: L } | null;
  statement: L;
}

/* ───────────────────────────────── Films ───────────────────────────────── */

export interface CastMember {
  actor: string;
  role: string;
}

export interface Trailer {
  /** Verified YouTube video id from an official channel. */
  youtubeId: string;
  title: string;
  channel: string;
}

export interface Film {
  id: FilmId;
  title: string;
  localTitle: L;
  year: number;
  /** ISO date of the first general theatrical release in the US. */
  releaseDate: string | null;
  status: "released" | "upcoming";
  director: string;
  writers: string[];
  basedOn: L;
  runtimeMinutes: number | null;
  synopsis: L;
  context: L;
  cast: CastMember[];
  composer: string;
  cinematography: string;
  editor: string | null;
  productionDesign: string | null;
  awards: L[];
  trailer: Trailer | null;
  sources: string[];
}

/* ───────────────────────────────── Timeline ───────────────────────────────── */

export interface TimelineEvent {
  id: string;
  /** Period / date label. Only documented dates, otherwise a relative period ("Antes de la Yihad"). */
  period: L;
  /** Monotonic sort key (roughly years, AG). */
  order: number;
  title: L;
  body: L;
  canon: Canon;
  spoiler: SpoilerLevel;
  film: FilmId | null;
  characters: CharacterId[];
  factions: FactionId[];
}

/* ───────────────────────────────── Media / Credits ───────────────────────────────── */

export type GalleryCategory = "characters" | "planets" | "architecture" | "technology" | "landscapes" | "films";

/** Processed Creative Commons asset (generated by scripts/fetch-commons.ts). */
export interface CommonsAsset {
  id: string;
  /** Commons file title without the "File:" prefix. */
  file: string;
  /** Public base path without extension, e.g. "/images/commons/zendaya". Variants: `${base}-{width}.{avif|webp}`. */
  base: string;
  widths: number[];
  width: number;
  height: number;
  author: string;
  license: string;
  licenseUrl: string | null;
  sourceUrl: string;
  /** Short neutral description (who/what, where, when) in both languages. */
  description: L;
  /** Normalised focal point (0..1) used for object-position. */
  focal: [number, number];
}

/** Original stills rendered from the site's own 3D scenes (scripts/capture-stills.ts). */
export interface StillAsset {
  id: string;
  base: string;
  widths: number[];
  width: number;
  height: number;
  description: L;
}

export interface GalleryItem {
  id: string;
  /** Either a Commons asset id or a still id. */
  asset: { kind: "commons" | "still"; id: string };
  title: L;
  caption: L;
  categories: GalleryCategory[];
}

export const SECRET_IDS = [
  "thumper", "fremen-words", "house-sigils", "spice-vision", "storm", "second-moon", "water-discipline", "litany",
] as const;

export type SecretId = (typeof SECRET_IDS)[number];

/** Knowledge cards unlocked by exploring (secret archive). */
export interface ArchiveCard {
  id: string;
  /** Secret that unlocks it. */
  secret: SecretId;
  title: L;
  body: L;
  canon: Canon;
}

/** Fremen / Chakobsa vocabulary hidden across the site (terminology from the novel's appendix). */
export interface LexiconEntry {
  term: string;
  meaning: L;
}
