"use client";

import { useDeferredValue, useId, useMemo, useState } from "react";
import { apiMap } from "@/app/lib/suitescriptApiMap";
import { OpenPopupLink } from "./OpenPopupLink";

const ORACLE = "https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help";

const modules = Array.from(new Set(apiMap.flatMap((entry) => entry.m))).sort();

function normalize(text: string) {
  return text.toLowerCase().replace(/[\s()]/g, "");
}

const searchable = apiMap.map((entry) =>
  normalize([entry.v1, ...entry.v2, ...entry.m, entry.n ?? ""].join(" ")),
);

export function ApiMapSearch() {
  const [query, setQuery] = useState("");
  const [moduleName, setModuleName] = useState("");
  const deferredQuery = useDeferredValue(query);
  const inputId = useId();
  const selectId = useId();

  const results = useMemo(() => {
    const q = normalize(deferredQuery);
    return apiMap.filter(
      (entry, index) =>
        (!q || searchable[index].includes(q)) &&
        (!moduleName || entry.m.includes(moduleName)),
    );
  }, [deferredQuery, moduleName]);

  return (
    <div className="rounded-2xl border border-[#D5E7E4] bg-white p-4 md:p-6 space-y-5">
      <div className="grid gap-4 md:grid-cols-[1fr_220px]">
        <div className="space-y-2">
          <label htmlFor={inputId} className="block font-bold text-[#12201F]">
            Search a SuiteScript 1.0 or 2.1 API
          </label>
          <input
            id={inputId}
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="For example nlapiLoadRecord or setFieldValue"
            autoComplete="off"
            spellCheck={false}
            className="w-full min-h-[48px] rounded-xl border border-[#9FC9C3] px-4 text-[16px] text-[#12201F] placeholder:text-[#5B6B69] focus:outline-none focus:ring-2 focus:ring-[#0D9488]"
          />
        </div>
        <div className="space-y-2">
          <label htmlFor={selectId} className="block font-bold text-[#12201F]">
            2.1 module
          </label>
          <select
            id={selectId}
            value={moduleName}
            onChange={(event) => setModuleName(event.target.value)}
            className="w-full min-h-[48px] rounded-xl border border-[#9FC9C3] bg-white px-3 text-[16px] text-[#12201F] focus:outline-none focus:ring-2 focus:ring-[#0D9488]"
          >
            <option value="">All modules</option>
            {modules.map((name) => (
              <option key={name} value={name}>
                {name}
              </option>
            ))}
          </select>
        </div>
      </div>

      <p className="text-[15px] text-[#3D4F4D]" aria-live="polite">
        Showing {results.length} of {apiMap.length} SuiteScript 1.0 APIs
      </p>

      {results.length > 0 && (
        <ul
          className="relative max-h-[70vh] overflow-y-auto rounded-xl border border-[#E1EEEC] bg-[#F7FBFA] px-4 divide-y divide-[#E1EEEC]"
          aria-label="SuiteScript 1.0 to 2.1 API map results"
          tabIndex={0}
        >
          {results.map((entry) => (
            <li key={entry.v1} className="py-3 [overflow-wrap:anywhere]">
              <code className="font-bold text-[#12201F]">{entry.v1}</code>
              <p className="text-[#0F3D3E]">
                <span aria-hidden="true">→ </span>
                <span className="sr-only">SuiteScript 2.1: </span>
                {entry.v2.length > 0 ? (
                  <code>{entry.v2.join(", ")}</code>
                ) : (
                  "No direct equivalent"
                )}
              </p>
              {entry.n && (
                <p className="text-[15px] text-[#3D4F4D]">{entry.n}</p>
              )}
              {(entry.m.length > 0 || entry.h) && (
                <p className="flex flex-wrap items-center gap-x-4 text-[15px] text-[#3D4F4D]">
                  {entry.m.length > 0 && <span>{entry.m.join(", ")}</span>}
                  {entry.h && (
                    <a
                      href={`${ORACLE}/${entry.h}`}
                      className="inline-flex min-h-[44px] items-center font-bold text-[#0F766E] underline underline-offset-4"
                      aria-label={`Oracle reference for ${entry.v2[0] ?? entry.v1}`}
                    >
                      Oracle reference
                    </a>
                  )}
                </p>
              )}
            </li>
          ))}
        </ul>
      )}

      {results.length === 0 && (
        <p className="text-[#12201F]">
          No match. Check the spelling, try a shorter part of the name, or set
          the module to All modules.
        </p>
      )}

      <p className="text-[#12201F]">
        Stuck on a 1.0 script that uses one of these?{" "}
        <OpenPopupLink source="tool_api_map" className="font-bold text-[#0F766E] underline underline-offset-2 hover:text-[#0F3D3E] inline-flex items-center min-h-11">
          Ask our team
        </OpenPopupLink>
      </p>
    </div>
  );
}
