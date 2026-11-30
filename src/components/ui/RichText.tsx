"use client";

import { Fragment, useMemo } from "react";
import { useBundle } from "@/components/experience/ContentContext";
import { useUnlock } from "@/hooks/useSecrets";

const discovered = new Set<string>();

/**
 * Plain text in which Fremen words (from the novel's glossary) glow faintly blue and
 * explain themselves on hover or focus. Finding three of them unlocks a hidden archive card.
 */
export function RichText({ text }: { text: string }) {
  const { lexicon } = useBundle();
  const unlock = useUnlock();
  const { regex, map } = useMemo(() => {
    const terms = lexicon.map((l) => l.term).sort((a, b) => b.length - a.length);
    const escaped = terms.map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
    return {
      regex: new RegExp(`(?<![\\p{L}\\p{N}])(${escaped.join("|")})(?![\\p{L}\\p{N}])`, "giu"),
      map: new Map(lexicon.map((l) => [l.term.toLowerCase(), l.meaning])),
    };
  }, [lexicon]);

  const parts = useMemo(() => text.split(regex), [text, regex]);
  const found = (term: string) => {
    discovered.add(term.toLowerCase());
    if (discovered.size >= 3) unlock("fremen-words");
  };

  return (
    <>
      {parts.map((part, i) => {
        const meaning = i % 2 === 1 ? map.get(part.toLowerCase()) : undefined;
        if (!meaning) return <Fragment key={i}>{part}</Fragment>;
        return (
          <span key={i} className="fremen-word" tabIndex={0} data-meaning={meaning} onPointerEnter={() => found(part)} onFocus={() => found(part)}>
            {part}
          </span>
        );
      })}
    </>
  );
}
