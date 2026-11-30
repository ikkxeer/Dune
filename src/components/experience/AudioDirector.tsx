"use client";

import { useEffect, useRef } from "react";
import { getAudio, type Ambience } from "@/services/audio/engine";
import { useExperience } from "@/stores/experience";
import { useSettings } from "@/stores/settings";
import { setSoundEnabled } from "@/services/audio/control";
import { runtime } from "@/stores/runtime";
import type { PlanetId } from "@/content/types";

const PLANET_AMBIENCE: Record<PlanetId, Ambience> = {
  arrakis: "desert",
  caladan: "caladan",
  "giedi-prime": "giedi-prime",
  kaitain: "kaitain",
  "salusa-secundus": "salusa-secundus",
};

/** Maps what is on screen to the ambience that should be playing (crossfades happen inside the engine). */
export function AudioDirector() {
  const scene = useExperience((s) => s.activeScene);
  const section = useExperience((s) => s.activeSection);
  const planet = useExperience((s) => s.planet);
  const thumperAt = useExperience((s) => s.thumperAt);
  const sound = useSettings((s) => s.sound);
  const lastThump = useRef(thumperAt);
  const volume = useSettings((s) => s.volume);

  useEffect(() => () => { void setSoundEnabled(false); }, []);

  useEffect(() => {
    const audio = getAudio();
    let ambience: Ambience;
    switch (scene) {
      case "hero":
        ambience = "desert";
        break;
      case "universe":
        ambience = "space";
        break;
      case "arrakis":
        ambience = PLANET_AMBIENCE[planet];
        break;
      case "tech":
        ambience = "tech";
        break;
      case "worm":
        ambience = "worm";
        break;
      case "spice":
        ambience = "spice";
        break;
      case "finale":
        ambience = runtime.progress.finale > 0.55 ? "night" : "desert";
        break;
      default:
        ambience = section === "films" ? "desert" : "space";
    }
    audio.setAmbience(ambience);
  }, [scene, section, planet]);

  useEffect(() => {
    if (scene !== "finale" || !sound) return;
    const audio = getAudio();
    const id = window.setInterval(() => audio.setAmbience(runtime.progress.finale > 0.55 ? "night" : "desert"), 1200);
    return () => window.clearInterval(id);
  }, [scene, sound]);

  useEffect(() => {
    getAudio().setVolume(volume);
  }, [volume]);

  useEffect(() => {
    if (!sound || scene !== "worm") return;
    let raf = 0;
    const loop = () => {
      getAudio().setIntensity(runtime.wormIntensity);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [sound, scene]);

  useEffect(() => {
    if (lastThump.current === thumperAt) return;
    lastThump.current = thumperAt;
    if (sound) getAudio().thump();
  }, [thumperAt, sound]);

  return null;
}
