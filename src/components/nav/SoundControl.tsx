"use client";

import { useI18n } from "@/i18n/I18nProvider";
import { useSettings } from "@/stores/settings";
import { setSoundEnabled } from "@/services/audio/control";

/** Persistent sound toggle with a volume slider. Sound starts off and only runs after an explicit click. */
export function SoundControl({ compact = false }: { compact?: boolean }) {
  const { dict } = useI18n();
  const sound = useSettings((s) => s.sound);
  const volume = useSettings((s) => s.volume);
  const setVolume = useSettings((s) => s.setVolume);
  return (
    <div className="group/sound flex items-center gap-3">
      <button
        type="button"
        className="btn-ghost"
        aria-pressed={sound}
        aria-label={sound ? dict.nav.soundOff : dict.nav.soundOn}
        onClick={() => void setSoundEnabled(!sound)}
        data-cursor="hover"
      >
        <span aria-hidden className="flex h-3.5 items-end gap-[2px]">
          {[0, 1, 2, 3].map((i) => (
            <span key={i} className="w-[2px] bg-current" style={{ height: sound ? `${40 + ((i * 37) % 60)}%` : "20%", animation: sound ? `eq ${0.9 + i * 0.2}s ease-in-out ${i * 0.1}s infinite alternate` : undefined }} />
          ))}
        </span>
        {compact ? null : <span className="hidden sm:inline">{sound ? dict.nav.soundOff : dict.nav.soundOn}</span>}
      </button>
      {sound ? (
        <label className="flex items-center gap-2">
          <span className="sr-only">{dict.nav.volume}</span>
          <input
            type="range"
            min={0}
            max={1}
            step={0.01}
            value={volume}
            onChange={(e) => setVolume(Number(e.target.value))}
            className="h-px w-16 cursor-pointer appearance-none bg-bone/30 accent-[var(--color-spice)] sm:w-20"
          />
        </label>
      ) : null}
    </div>
  );
}
