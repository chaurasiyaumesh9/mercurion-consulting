"use client";

import type { AnchorHTMLAttributes, MouseEvent } from "react";
import {
  type DataLayerEventParams,
  pushDataLayerEvent,
} from "@/app/lib/analytics";

type TrackedLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  eventName: string;
  eventParams?: DataLayerEventParams;
};

/**
 * Client anchor wrapper that pushes a GTM dataLayer event on click.
 */
export function TrackedLink({
  eventName,
  eventParams,
  onClick,
  children,
  ...props
}: TrackedLinkProps) {
  function handleClick(e: MouseEvent<HTMLAnchorElement>) {
    pushDataLayerEvent(eventName, eventParams);
    onClick?.(e);
  }

  return (
    <a {...props} onClick={handleClick}>
      {children}
    </a>
  );
}
