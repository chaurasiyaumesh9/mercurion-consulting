"use client";

import { ChevronDown, ChevronUp } from "lucide-react";
import { type ReactNode, useId, useState } from "react";

type ExpandableProjectsProps = {
  totalCount: number;
  extraCount: number;
  children: ReactNode;
};

/**
 * Accessible toggle wrapper that keeps all children rendered in SSR HTML
 * while visually collapsed until expanded.
 */
export function ExpandableProjects({
  totalCount,
  extraCount,
  children,
}: ExpandableProjectsProps) {
  const [expanded, setExpanded] = useState(false);
  const panelId = useId();

  return (
    <div>
      <button
        type="button"
        aria-expanded={expanded}
        aria-controls={panelId}
        onClick={() => setExpanded((prev) => !prev)}
        className="min-h-11 px-6 py-3 rounded-lg border border-[#0F3D3E] text-[#0F3D3E] hover:bg-[#0F3D3E] hover:text-white font-bold transition-colors inline-flex items-center gap-2"
      >
        <span>
          {expanded
            ? "Hide additional case studies"
            : `View all ${totalCount} case studies (${extraCount} more)`}
        </span>
        {expanded ? (
          <ChevronUp className="w-4 h-4 shrink-0" aria-hidden="true" />
        ) : (
          <ChevronDown className="w-4 h-4 shrink-0" aria-hidden="true" />
        )}
      </button>

      <div
        id={panelId}
        hidden={!expanded}
        className={expanded ? "grid grid-cols-1 md:grid-cols-2 gap-5 mt-6" : "hidden"}
      >
        {children}
      </div>
    </div>
  );
}
