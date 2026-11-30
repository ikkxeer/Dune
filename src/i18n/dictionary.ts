import { cache } from "react";
import type { Lang } from "@/content/types";
import { localize, type Localized } from "@/content/localize";
import { ui, type UIDictionary } from "./ui";

export type Dictionary = Localized<UIDictionary>;

export const getDictionary = cache((lang: Lang): Dictionary => localize(ui, lang));
