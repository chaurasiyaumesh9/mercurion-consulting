"use client";

import { useId, useMemo, useState } from "react";
import { govApis, type GovApi } from "@/app/lib/governanceData";
import { OpenPopupLink } from "./OpenPopupLink";

export const scriptTypes = [
  { id: "scheduled", label: "Scheduled script", limit: 10000 },
  { id: "mr-input", label: "Map/reduce: getInputData", limit: 10000 },
  { id: "mr-map", label: "Map/reduce: map (per call)", limit: 1000 },
  { id: "mr-reduce", label: "Map/reduce: reduce (per call)", limit: 5000 },
  { id: "mr-summarize", label: "Map/reduce: summarize", limit: 10000 },
  { id: "restlet", label: "RESTlet", limit: 5000 },
  { id: "suitelet", label: "Suitelet", limit: 1000 },
  { id: "userevent", label: "User event script", limit: 1000 },
  { id: "client", label: "Client script", limit: 1000 },
  { id: "massupdate", label: "Mass update (per record)", limit: 1000 },
  { id: "workflow", label: "Workflow action (per workflow state)", limit: 1000 },
  { id: "portlet", label: "Portlet", limit: 1000 },
  { id: "bundle", label: "Bundle installation script", limit: 10000 },
  { id: "sdf", label: "SDF installation script", limit: 10000 },
  { id: "plugin", label: "Custom plug-in", limit: 10000 },
];

const recordTypes = [
  { id: 0, label: "Transaction record", hint: "For example sales order or invoice." },
  { id: 1, label: "Custom record", hint: "Any custom record type." },
  { id: 2, label: "Other standard record", hint: "For example customer or item." },
];

const modules = Array.from(new Set(govApis.map((api) => api.mod))).sort();
const byId = new Map(govApis.map((api) => [api.id, api]));

type Row = { key: number; apiId: string; calls: number };

function unitsFor(api: GovApi | undefined, recordType: number) {
  if (!api) return 0;
  return Array.isArray(api.u) ? api.u[recordType] : api.u;
}

function toCount(value: string) {
  const n = Math.floor(Number(value));
  return Number.isFinite(n) && n > 0 ? Math.min(n, 1000000) : 0;
}

const fieldClass =
  "min-h-[48px] rounded-xl border border-[#9FC9C3] bg-white px-3 text-[16px] text-[#12201F] focus:outline-none focus:ring-2 focus:ring-[#0D9488]";
const buttonClass =
  "inline-flex min-h-[44px] items-center rounded-xl border border-[#0F766E] px-4 font-bold text-[#0F766E] hover:bg-[#EEF7F6]";

function ApiRows({
  title,
  hint,
  rows,
  setRows,
  recordType,
  nextKey,
  subtotal,
}: {
  title: string;
  hint: string;
  rows: Row[];
  setRows: (rows: Row[]) => void;
  recordType: number;
  nextKey: () => number;
  subtotal: string;
}) {
  const baseId = useId();
  return (
    <fieldset className="space-y-3">
      <legend className="font-heading text-xl font-bold text-[#12201F]">{title}</legend>
      <p className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 text-[15px] text-[#3D4F4D]">
        <span>{hint}</span>
        <span className="font-bold text-[#12201F]">{subtotal}</span>
      </p>
      {rows.map((row, index) => {
        const api = byId.get(row.apiId);
        const each = unitsFor(api, recordType);
        return (
          <div
            key={row.key}
            className="grid grid-cols-[96px_minmax(0,1fr)] items-end gap-3 rounded-xl border border-[#E1EEEC] bg-[#F7FBFA] p-3 md:grid-cols-[minmax(0,1fr)_100px_190px]"
          >
            <div className="col-span-2 space-y-1 md:col-span-1">
              <label htmlFor={`${baseId}-api-${row.key}`} className="block text-[15px] font-bold text-[#12201F]">
                API call {index + 1}
              </label>
              <select
                id={`${baseId}-api-${row.key}`}
                value={row.apiId}
                onChange={(event) =>
                  setRows(rows.map((r) => (r.key === row.key ? { ...r, apiId: event.target.value } : r)))
                }
                className={`${fieldClass} w-full`}
              >
                {modules.map((mod) => (
                  <optgroup key={mod} label={mod}>
                    {govApis
                      .filter((a) => a.mod === mod)
                      .map((a) => (
                        <option key={a.id} value={a.id}>
                          {a.api}
                        </option>
                      ))}
                  </optgroup>
                ))}
              </select>
            </div>
            <div className="space-y-1">
              <label htmlFor={`${baseId}-calls-${row.key}`} className="block text-[15px] font-bold text-[#12201F]">
                Calls
              </label>
              <input
                id={`${baseId}-calls-${row.key}`}
                type="number"
                inputMode="numeric"
                min={0}
                value={row.calls}
                onChange={(event) =>
                  setRows(rows.map((r) => (r.key === row.key ? { ...r, calls: toCount(event.target.value) } : r)))
                }
                className={`${fieldClass} w-full`}
              />
            </div>
            <div className="flex min-h-[48px] items-center justify-between gap-2">
              <span className="whitespace-nowrap text-[15px] leading-tight text-[#3D4F4D]">
                <span className="block text-[13px]">
                  {each} × {row.calls}
                </span>
                <strong className="text-[17px] text-[#12201F]">{(each * row.calls).toLocaleString("en-US")} units</strong>
              </span>
              <button
                type="button"
                onClick={() => setRows(rows.filter((r) => r.key !== row.key))}
                className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-[#E8B4A4] bg-white px-3 text-[14px] font-bold text-[#9A3412] hover:bg-[#FDECE7]"
                aria-label={`Remove API call ${index + 1}`}
              >
                Remove
              </button>
            </div>
            {api?.n && <p className="text-[14px] text-[#3D4F4D] col-span-2 md:col-span-3">Oracle: {api.n}.</p>}
          </div>
        );
      })}
      <button
        type="button"
        className={buttonClass}
        onClick={() => setRows([...rows, { key: nextKey(), apiId: "N/record record.load(options)", calls: 1 }])}
      >
        Add an API call
      </button>
    </fieldset>
  );
}

export function GovernanceCalculator() {
  const [scriptType, setScriptType] = useState("scheduled");
  const [recordType, setRecordType] = useState(0);
  const [records, setRecords] = useState(100);
  const [counter, setCounter] = useState(10);
  const [onceRows, setOnceRows] = useState<Row[]>([
    { key: 1, apiId: "N/search search.load(options)", calls: 1 },
    { key: 2, apiId: "N/search ResultSet.getRange(options)", calls: 1 },
  ]);
  const [eachRows, setEachRows] = useState<Row[]>([
    { key: 3, apiId: "N/record record.load(options)", calls: 1 },
    { key: 4, apiId: "N/record Record.save(options)", calls: 1 },
  ]);
  const scriptId = useId();
  const recordId = useId();
  const countId = useId();

  const nextKey = () => {
    setCounter((c) => c + 1);
    return counter + 1;
  };

  const result = useMemo(() => {
    const limit = scriptTypes.find((s) => s.id === scriptType)?.limit ?? 1000;
    const once = onceRows.reduce((sum, r) => sum + unitsFor(byId.get(r.apiId), recordType) * r.calls, 0);
    const perRecord = eachRows.reduce((sum, r) => sum + unitsFor(byId.get(r.apiId), recordType) * r.calls, 0);
    const total = once + perRecord * records;
    const maxRecords = perRecord > 0 ? Math.max(0, Math.floor((limit - once) / perRecord)) : null;
    return { limit, once, perRecord, total, maxRecords, percent: Math.round((total / limit) * 100) };
  }, [scriptType, recordType, records, onceRows, eachRows]);

  const over = result.total > result.limit;
  const fmt = (n: number) => n.toLocaleString("en-US");

  return (
    <div className="rounded-2xl border border-[#D5E7E4] bg-white p-4 md:p-6 space-y-6">
      <div className="grid gap-4 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1.2fr)_minmax(0,0.8fr)]">
        <div className="space-y-1">
          <label htmlFor={scriptId} className="block font-bold text-[#12201F]">
            Script type
          </label>
          <select id={scriptId} value={scriptType} onChange={(e) => setScriptType(e.target.value)} className={`${fieldClass} w-full`}>
            {scriptTypes.map((s) => (
              <option key={s.id} value={s.id}>
                {s.label}
              </option>
            ))}
          </select>
          <p className="text-[14px] text-[#3D4F4D]">Limit: {fmt(result.limit)} units</p>
        </div>
        <div className="space-y-1">
          <label htmlFor={recordId} className="block font-bold text-[#12201F]">
            Record type
          </label>
          <select id={recordId} value={recordType} onChange={(e) => setRecordType(Number(e.target.value))} className={`${fieldClass} w-full`}>
            {recordTypes.map((r) => (
              <option key={r.id} value={r.id}>
                {r.label}
              </option>
            ))}
          </select>
          <p className="text-[14px] text-[#3D4F4D]">{recordTypes[recordType].hint}</p>
        </div>
        <div className="space-y-1">
          <label htmlFor={countId} className="block font-bold text-[#12201F]">
            Records per run
          </label>
          <input
            id={countId}
            type="number"
            inputMode="numeric"
            min={0}
            value={records}
            onChange={(e) => setRecords(toCount(e.target.value))}
            className={`${fieldClass} w-full`}
          />
        </div>
      </div>

      <ApiRows
        title="Calls made once per run"
        hint="For example loading a saved search and getting the results."
        rows={onceRows}
        setRows={setOnceRows}
        recordType={recordType}
        nextKey={nextKey}
        subtotal={`Subtotal: ${fmt(result.once)} units`}
      />
      <ApiRows
        title="Calls made for each record"
        hint="For example loading, changing and saving every record from the search."
        rows={eachRows}
        setRows={setEachRows}
        recordType={recordType}
        nextKey={nextKey}
        subtotal={`${fmt(result.perRecord)} units a record`}
      />

      <div
        className={`rounded-xl p-5 space-y-2 ${over ? "bg-[#FDECE7] border border-[#E8B4A4]" : "bg-[#EEF7F6] border border-[#B8DCD6]"}`}
        aria-live="polite"
      >
        <p className="font-heading text-2xl font-bold text-[#12201F]">
          {fmt(result.total)} of {fmt(result.limit)} units ({result.percent}%)
        </p>
        <div className="h-3 w-full overflow-hidden rounded-full bg-white" aria-hidden="true">
          <div
            className={`h-full rounded-full ${over ? "bg-[#C2410C]" : "bg-[#0D9488]"}`}
            style={{ width: `${Math.min(100, result.percent)}%` }}
          />
        </div>
        <p className={`font-bold ${over ? "text-[#9A3412]" : "text-[#0F5F58]"}`}>
          {over
            ? "Over the limit: this run would fail with SSS_USAGE_LIMIT_EXCEEDED."
            : "Within the limit for this script type."}
        </p>
        <p className="text-[#12201F]">
          {fmt(result.once)} units once, plus {fmt(result.perRecord)} units for each of {fmt(records)} records.
        </p>
        {result.maxRecords !== null && (
          <p className="text-[#12201F]">
            At {fmt(result.perRecord)} units a record, one run can handle about <strong>{fmt(result.maxRecords)} records</strong> before it hits the limit.
          </p>
        )}
        <p className="text-[#12201F]">
          {result.percent >= 70 ? "Close to the limit? " : "Want a second pair of eyes on the script? "}
          <OpenPopupLink source="tool_governance" className="font-bold text-[#0F766E] underline underline-offset-2 hover:text-[#0F3D3E] inline-flex items-center min-h-11">
            Ask our team to look at it
          </OpenPopupLink>
        </p>
      </div>
    </div>
  );
}
