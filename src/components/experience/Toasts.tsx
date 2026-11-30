"use client";

import { useI18n } from "@/i18n/I18nProvider";
import { useExperience } from "@/stores/experience";

/** Archive discoveries surface as small, quiet notices in the lower corner. */
export function Toasts() {
  const { dict } = useI18n();
  const toasts = useExperience((s) => s.toasts);
  const dismiss = useExperience((s) => s.dismissToast);
  return (
    <div className="pointer-events-none fixed bottom-5 left-[var(--gutter)] z-[120] flex max-w-[min(26rem,calc(100vw-2.5rem))] flex-col gap-3" role="status" aria-live="polite">
      {toasts.map((toast) => (
        <div key={toast.id} className="pointer-events-auto animate-[toast_0.9s_var(--ease-cine)_both] border border-sand/40 bg-void/90 p-4 backdrop-blur-sm">
          <div className="flex items-start justify-between gap-4">
            <p className="t-micro text-spice">◆ {dict.secrets.found}</p>
            <button type="button" className="t-micro text-bone/60 hover:text-bone" onClick={() => dismiss(toast.id)} aria-label={dict.a11y.close}>
              ✕
            </button>
          </div>
          <p className="t-heading mt-2 !text-[0.95rem]">{toast.title}</p>
          <p className="mt-1 text-sm text-bone/70">{toast.body}</p>
        </div>
      ))}
    </div>
  );
}
