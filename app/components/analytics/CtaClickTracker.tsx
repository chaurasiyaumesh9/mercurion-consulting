"use client";

import { useEffect } from "react";
import { pushDataLayerEvent } from "@/app/lib/analytics";

/** Internal paths that count as a step towards an enquiry. */
const CTA_PATH = /^\/(contact|services\/[^/]+|netsuite-agency-partner|netsuite-consultant|case-studies)\/?$/;

/**
 * Sends a cta_click event when a visitor clicks a link to the contact form,
 * a service page or another lead page. One listener for the whole site, so
 * every blog's CTA button and in-text service links are covered.
 * Only the site's own link text and paths are sent, never personal data.
 */
export function CtaClickTracker() {
  useEffect(() => {
    function onClick(event: MouseEvent) {
      const target = event.target as Element | null;
      const link = target?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!link || link.origin !== window.location.origin) return;
      const isContact = link.pathname === "/" && link.hash === "#contact";
      if (!isContact && !CTA_PATH.test(link.pathname)) return;
      pushDataLayerEvent("cta_click", {
        cta_target: isContact ? "/#contact" : link.pathname,
        cta_text: (link.innerText || link.getAttribute("aria-label") || "").trim().slice(0, 80),
        cta_page: window.location.pathname,
      });
    }
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);
  return null;
}
