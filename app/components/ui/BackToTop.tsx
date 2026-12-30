"use client";

import { ChevronUp } from "lucide-react";
import { useEffect, useState } from "react";

export function BackToTop() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setIsVisible(window.scrollY > 300);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
  };

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label="Back to top"
      data-floating=""
      className={`fixed bottom-24 right-[30px] z-50 h-11 w-11 rounded-full bg-[#0F3D3E] text-white shadow-lg transition-all hover:bg-[#0F766E] focus:outline-none focus:ring-2 focus:ring-[#2DD4BF] focus:ring-offset-2 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 pointer-events-none translate-y-2"
      }`}
    >
      <ChevronUp className="mx-auto h-5 w-5" aria-hidden="true" />
    </button>
  );
}
