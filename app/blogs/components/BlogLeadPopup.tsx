"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import { pushDataLayerEvent } from "@/app/lib/analytics";
import { OPEN_POPUP_EVENT } from "./OpenPopupLink";
import type { PopupCopy } from "./popupCopy";

const ContactForm = dynamic(() => import("@/app/components/forms/ContactForm"), {
  ssr: false,
  loading: () => <p className="p-6 text-[#4B5F5D]">Loading the form…</p>,
});

const STORAGE_KEY = "mercurion_blog_popup_seen";
const QUIET_DAYS = 7;
const DESKTOP_QUERY = "(min-width: 768px)";

type Mode = "hidden" | "bar" | "modal";

function seenRecently(): boolean {
  try {
    const value = Number(localStorage.getItem(STORAGE_KEY));
    return Boolean(value) && Date.now() - value < QUIET_DAYS * 86_400_000;
  } catch {
    return false;
  }
}

function markSeen(): void {
  try {
    localStorage.setItem(STORAGE_KEY, String(Date.now()));
  } catch {
    // Storage can be blocked. The popup then shows again next visit.
  }
}

function track(event: string, popupType: string): void {
  pushDataLayerEvent(event, {
    popup_type: popupType,
    page_path: window.location.pathname,
  });
}

export function BlogLeadPopup({ copy }: { copy: PopupCopy }) {
  const [mode, setMode] = useState<Mode>("hidden");
  const triggered = useRef(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);

  const show = useCallback((next: "bar" | "modal") => {
    if (triggered.current) return;
    triggered.current = true;
    markSeen();
    lastFocus.current = document.activeElement as HTMLElement | null;
    setMode(next);
    track("popup_view", next);
  }, []);

  // A CTA button on the page asked for the form: open it whatever the timer says.
  useEffect(() => {
    const onOpen = (e: Event) => {
      const source = (e as CustomEvent<{ source?: string }>).detail?.source || "cta";
      triggered.current = true;
      markSeen();
      lastFocus.current = document.activeElement as HTMLElement | null;
      setMode("modal");
      track("popup_view", source);
    };
    window.addEventListener(OPEN_POPUP_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_POPUP_EVENT, onOpen);
  }, []);

  useEffect(() => {
    if (seenRecently()) return;
    const desktop = window.matchMedia(DESKTOP_QUERY).matches;
    const threshold = desktop ? 0.5 : 0.3;

    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (max > 0 && window.scrollY / max >= threshold) {
        show(desktop ? "modal" : "bar");
      }
    };
    const onLeave = (e: MouseEvent) => {
      if (desktop && !e.relatedTarget && e.clientY <= 0) show("modal");
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("mouseout", onLeave);
    return () => {
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("mouseout", onLeave);
    };
  }, [show]);

  const close = useCallback(() => {
    track("popup_close", mode);
    setMode("hidden");
    lastFocus.current?.focus?.();
  }, [mode]);

  useEffect(() => {
    if (mode !== "modal") return;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    document.addEventListener("keydown", onKey);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
    };
  }, [mode, close]);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("popup-bar-open", mode === "bar");
    return () => root.classList.remove("popup-bar-open");
  }, [mode]);

  if (mode === "hidden") return null;

  if (mode === "bar") {
    return (
      <>
      <div aria-hidden="true" className="h-16" />
      <div className="fixed inset-x-0 bottom-0 z-40 bg-[#0F3D3E] text-white shadow-[0_-4px_16px_rgba(0,0,0,0.15)]">
        <div className="max-w-[800px] mx-auto flex items-center gap-2 pl-4 pr-1 py-1">
          <p className="flex-1 text-[15px] font-medium leading-snug py-2">{copy.barText}</p>
          <button
            type="button"
            onClick={() => {
              track("popup_open", "bar");
              setMode("modal");
            }}
            className="min-h-11 px-4 rounded-lg bg-[#2DD4BF] text-[#0F3D3E] font-semibold"
          >
            Ask our team
          </button>
          <button
            type="button"
            onClick={close}
            aria-label="Close this message"
            className="min-h-11 min-w-11 flex items-center justify-center rounded-lg"
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>
      </div>
      </>
    );
  }

  return (
    <div
      className="fixed inset-0 z-[70] flex items-end md:items-center justify-center bg-black/50 p-0 md:p-6"
      onClick={(e) => {
        if (e.target === e.currentTarget) close();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="blog-popup-title"
        aria-describedby="blog-popup-text"
        className="w-full md:max-w-[640px] max-h-[92vh] overflow-y-auto bg-[#EEF7F6] rounded-t-2xl md:rounded-2xl"
      >
        <div className="flex items-start gap-4 p-6 pb-4">
          <div className="flex-1">
            <h2 id="blog-popup-title" className="font-heading text-2xl font-bold text-[#0F3D3E]">
              {copy.title}
            </h2>
            <p id="blog-popup-text" className="mt-2 text-[#33504D]">
              {copy.text}
            </p>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={close}
            aria-label="Close this form"
            className="min-h-11 min-w-11 flex items-center justify-center rounded-lg text-[#0F3D3E] hover:bg-white"
          >
            <X size={22} aria-hidden="true" />
          </button>
        </div>
        <div className="px-4 pb-4 md:px-6 md:pb-6">
          <ContactForm formName="blog_popup" compact />
        </div>
      </div>
    </div>
  );
}
