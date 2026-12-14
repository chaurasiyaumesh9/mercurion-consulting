const STORAGE_KEY = "mercurion_lead_source";

type LeadSource = {
  firstPage: string;
  previousPage: string;
  currentPage: string;
  cameFrom: string;
  campaign: string;
};

export const LEAD_SOURCE_FIELDS = [
  ["firstPage", "First page"],
  ["previousPage", "Page before the form"],
  ["cameFrom", "Came from"],
  ["campaign", "Campaign"],
] as const;

function read(): LeadSource | null {
  try {
    const value = sessionStorage.getItem(STORAGE_KEY);
    return value ? (JSON.parse(value) as LeadSource) : null;
  } catch {
    return null;
  }
}

function getCameFrom(): string {
  if (!document.referrer) return "direct or unknown";
  try {
    const { hostname } = new URL(document.referrer);
    return hostname === window.location.hostname
      ? "our own site, opened in a new tab"
      : hostname;
  } catch {
    return "direct or unknown";
  }
}

function getCampaign(): string {
  const params = new URLSearchParams(window.location.search);
  return (
    ["utm_source", "utm_medium", "utm_campaign"]
      .map((name) => params.get(name))
      .filter(Boolean)
      .join(" / ") || "none"
  );
}

/**
 * Remember which pages a visitor saw before sending an enquiry. Kept in
 * sessionStorage, so it is gone when the tab closes.
 */
export function recordPageVisit(pathname: string): void {
  const saved = read();
  if (saved?.currentPage === pathname) return;

  const next: LeadSource = saved
    ? { ...saved, previousPage: saved.currentPage, currentPage: pathname }
    : {
        firstPage: pathname,
        previousPage: "none",
        currentPage: pathname,
        cameFrom: getCameFrom(),
        campaign: getCampaign(),
      };

  try {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Storage can be blocked. The form must still work without it.
  }
}

/** Add the lead source to an enquiry. Adds nothing if it is not available. */
export function appendLeadSource(formData: FormData): void {
  const source = read();
  if (!source) return;
  for (const [field] of LEAD_SOURCE_FIELDS) {
    formData.append(field, source[field]);
  }
}
