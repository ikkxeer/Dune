"use client";

import { Component, type ReactNode } from "react";
import { useExperience } from "@/stores/experience";
import { useLoading } from "@/stores/loading";

export function disableGraphics() {
  useExperience.getState().setWebgl(false);
  useLoading.getState().setSkipGraphics(true);
}

/** Keep the editorial experience available if the chunk or renderer fails. */
export class GraphicsBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  override state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  override componentDidCatch() {
    disableGraphics();
  }

  override render() {
    return this.state.failed ? null : this.props.children;
  }
}
