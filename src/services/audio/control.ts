"use client";

import { getAudio } from "./engine";
import { useSettings } from "@/stores/settings";

let request = 0;
let requested = false;

/** Start Web Audio from a user gesture and ignore superseded toggle requests. */
export async function setSoundEnabled(on: boolean) {
  const version = ++request;
  requested = on;
  const settings = useSettings.getState();
  const audio = getAudio();
  if (!on) {
    audio.disable();
    settings.setSound(false);
    return;
  }
  try {
    await audio.enable(settings.volume);
    if (version === request) settings.setSound(true);
    else if (!requested) audio.disable();
  } catch {
    if (version === request) settings.setSound(false);
  }
}
