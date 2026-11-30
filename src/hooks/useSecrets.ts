"use client";

import { useCallback } from "react";
import { useBundle } from "@/components/experience/ContentContext";
import { useI18n } from "@/i18n/I18nProvider";
import { useExperience } from "@/stores/experience";
import { getAudio } from "@/services/audio/engine";
import { useSettings } from "@/stores/settings";
import type { SecretId } from "@/content/types";

/** Unlocks a secret once, announcing the archive fragment it reveals. */
export function useUnlock() {
  const { archiveCards } = useBundle();
  const { dict } = useI18n();
  return useCallback(
    (id: SecretId) => {
      const exp = useExperience.getState();
      if (!exp.unlockSecret(id)) return false;
      const card = archiveCards.find((c) => c.secret === id);
      exp.pushToast({ title: card?.title ?? id, body: dict.secrets.unlocked });
      if (useSettings.getState().sound) getAudio().chime();
      return true;
    },
    [archiveCards, dict],
  );
}
