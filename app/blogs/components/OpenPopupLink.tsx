"use client";

import type { ReactNode } from "react";

export const OPEN_POPUP_EVENT = "mercurion:open-popup";

/**
 * Opens the blog enquiry popup on the same page. Without JavaScript it is a
 * normal link to the contact form.
 */
export function OpenPopupLink({
  source,
  className,
  children,
}: {
  source: string;
  className: string;
  children: ReactNode;
}) {
  return (
    <a
      href="/#contact"
      className={className}
      onClick={(e) => {
        e.preventDefault();
        window.dispatchEvent(new CustomEvent(OPEN_POPUP_EVENT, { detail: { source } }));
      }}
    >
      {children}
    </a>
  );
}
