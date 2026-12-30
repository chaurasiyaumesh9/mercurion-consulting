"use client";

import Link from "next/link";
import { useEffect, useId, useMemo, useRef, useState } from "react";
import { OpenPopupLink } from "./OpenPopupLink";

export type GuideEntry = { code: string; slug: string; meaning: string };

const ORACLE_LIST =
  "https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help/section_N3539978.html";

const link =
  "font-bold text-[#0F766E] underline underline-offset-4 decoration-[#0F766E]/40 hover:decoration-[#0F766E]";

function normalise(value: string) {
  return value.trim().toUpperCase().replace(/[\s-]+/g, "_");
}

export function ErrorCodeSearch({ guides }: { guides: GuideEntry[] }) {
  const inputId = useId();
  const [query, setQuery] = useState("");
  const [oracle, setOracle] = useState<[string, string][] | null>(null);
  const [loadFailed, setLoadFailed] = useState(false);
  const loading = useRef(false);

  useEffect(() => {
    if (!query.trim() || oracle || loading.current) return;
    loading.current = true;
    fetch("/data/netsuite-error-codes.json")
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
      .then((data: [string, string][]) => setOracle(data))
      .catch(() => setLoadFailed(true));
  }, [query, oracle]);

  const results = useMemo(() => {
    const q = query.trim();
    if (q.length < 2) return null;
    const code = normalise(q);
    const text = q.toLowerCase();
    const guideCodes = new Set(guides.map((g) => normalise(g.code.split(" ")[0])));
    const messages = new Map(oracle ?? []);
    const guideHits = guides.filter(
      (g) =>
        normalise(g.code).includes(code) ||
        g.meaning.toLowerCase().includes(text) ||
        (messages.get(normalise(g.code.split(" ")[0])) ?? "").toLowerCase().includes(text),
    );
    const oracleHits = (oracle ?? [])
      .filter(([c, m]) => !guideCodes.has(c) && (c.includes(code) || m.toLowerCase().includes(text)))
      .sort((a, b) => Number(!a[0].startsWith(code)) - Number(!b[0].startsWith(code)));
    return { guideHits, oracleHits: oracleHits.slice(0, 25), oracleTotal: oracleHits.length };
  }, [query, guides, oracle]);

  return (
    <div className="rounded-2xl border border-[#D5E7E4] bg-white p-4 md:p-6 space-y-4">
      <div className="space-y-1">
        <label htmlFor={inputId} className="block font-heading text-xl font-bold text-[#12201F]">
          Search NetSuite error codes
        </label>
        <p className="text-[15px] text-[#3D4F4D]">
          Type a code or a few words from the message, such as SSS_USAGE or &quot;invalid field&quot;.
        </p>
      </div>
      <input
        id={inputId}
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        autoComplete="off"
        spellCheck={false}
        placeholder="For example INVALID_FLD_VALUE"
        className="min-h-[48px] w-full rounded-xl border border-[#9FC9C3] bg-white px-3 text-[16px] text-[#12201F] focus:outline-none focus:ring-2 focus:ring-[#0D9488]"
      />

      <p aria-live="polite" className="text-[15px] font-bold text-[#12201F]">
        {results === null
          ? `${guides.length} full guides, plus Oracle's list of about 1,300 codes.`
          : `${results.guideHits.length} ${results.guideHits.length === 1 ? "guide" : "guides"}${
              oracle ? `, ${results.oracleTotal} more ${results.oracleTotal === 1 ? "code" : "codes"} in Oracle's list` : ""
            }`}
      </p>

      {results && (
        <div className="space-y-6">
          {results.guideHits.length > 0 && (
            <div className="space-y-2">
            <p className="m-0 font-heading text-lg font-bold text-[#12201F]">Our guides</p>
            <ul aria-label="Errors with a full guide" style={{ listStyle: "none", paddingLeft: 0 }} className="relative m-0 flex max-h-[50vh] flex-col gap-3 overflow-y-auto pr-1" tabIndex={0}>
              {results.guideHits.map((g) => (
                <li key={g.slug} className="m-0 rounded-xl border border-[#B8DCD6] bg-[#EEF7F6] p-4">
                  <p className="m-0 text-[13px] font-bold uppercase tracking-wide text-[#0F5F58]">Full guide</p>
                  <p className="mt-1 font-bold [overflow-wrap:anywhere]">
                    <Link href={`/blogs/${g.slug}`} className={link}>
                      {g.code}
                    </Link>
                  </p>
                  <p className="mt-1 text-[#12201F]">{g.meaning}</p>
                </li>
              ))}
            </ul>
            </div>
          )}

          {!oracle && !loadFailed && <p className="text-[15px] text-[#3D4F4D]">Loading Oracle&apos;s list…</p>}
          {loadFailed && (
            <p className="text-[15px] text-[#3D4F4D]">
              Oracle&apos;s list could not load. You can read it on <a href={ORACLE_LIST} className={link}>Oracle&apos;s Error Status Codes page</a>.
            </p>
          )}

          {results.oracleHits.length > 0 && (
            <>
              <p className="m-0 font-heading text-lg font-bold text-[#12201F]">More codes from Oracle&apos;s list</p>
              <ul aria-label="More codes from Oracle's list" style={{ listStyle: "none", paddingLeft: 0 }} className="relative m-0 flex max-h-[50vh] flex-col gap-3 overflow-y-auto pr-1" tabIndex={0}>
                {results.oracleHits.map(([c, m]) => (
                  <li key={c} className="m-0 rounded-xl border border-[#E1EEEC] bg-[#F7FBFA] p-4">
                    <p className="font-bold text-[#12201F] [overflow-wrap:anywhere]">{c}</p>
                    {m && (
                      <p className="mt-1 text-[15px] text-[#3D4F4D]">
                        <span className="sr-only">Oracle&apos;s message: </span>
                        {m}
                      </p>
                    )}
                  </li>
                ))}
              </ul>
              <p className="text-[14px] text-[#3D4F4D]">
                {results.oracleTotal > results.oracleHits.length && `Showing the first ${results.oracleHits.length}. Type more to narrow it. `}
                Messages from <a href={ORACLE_LIST} className={link}>Oracle&apos;s Error Status Codes list</a>. {"{1}"} and {"{2}"} are filled in with the field or record when the error appears.
              </p>
            </>
          )}

          {oracle && results.guideHits.length === 0 && results.oracleHits.length === 0 && (
            <p className="text-[#12201F]">
              No match. Check the spelling, or try one word from the message.
            </p>
          )}

          {results.guideHits.length === 0 && (
            <p className="text-[#12201F]">
              No guide for this error yet?{" "}
              <OpenPopupLink source="tool_error_search" className="font-bold text-[#0F766E] underline underline-offset-2 hover:text-[#0F3D3E] inline-flex items-center min-h-11">
                Send it to our team
              </OpenPopupLink>
            </p>
          )}
        </div>
      )}
    </div>
  );
}
