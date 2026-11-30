"use client";

import { getAudio } from "./engine";
import { useSettings } from "@/stores/settings";

/** Single entry point for toggling sound. Must be called from a user gesture. */
export async function setSoundEnabled(on: boolean) {
  const settings = useSettings.getState();
  const audio = getAudio();
  if (on) {
    try {
      await audio.enable(settings.volume);
      settings.setSound(true);
    } catch {
      settings.setSound(false);
    }
  } else {
    audio.disable();
    settings.setSound(false);
  }
}
