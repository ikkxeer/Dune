"use client";

import { useEffect, useRef, type ComponentPropsWithoutRef } from "react";
import { lockScroll } from "@/services/scroller";

interface ModalProps extends ComponentPropsWithoutRef<"dialog"> {
  onDismiss: () => void;
}

/** Native modal semantics isolate the page and return focus to the opener. */
export function Modal({ onDismiss, ...props }: ModalProps) {
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const element = dialog.current;
    if (!element) return;
    const opener = document.activeElement;
    const unlock = lockScroll();
    element.showModal();
    return () => {
      element.close();
      unlock();
      if (opener instanceof HTMLElement && opener.isConnected) opener.focus({ preventScroll: true });
    };
  }, []);

  return (
    <dialog
      {...props}
      ref={dialog}
      data-lenis-prevent
      onCancel={(event) => {
        event.preventDefault();
        onDismiss();
      }}
    />
  );
}
