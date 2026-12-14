"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { recordPageVisit } from "@/app/lib/leadSource";

/** Records page visits so an enquiry email can show where the lead came from. */
export function LeadSourceTracker() {
  const pathname = usePathname();

  useEffect(() => {
    recordPageVisit(pathname);
  }, [pathname]);

  return null;
}
