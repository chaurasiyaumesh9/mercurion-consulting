export type DataLayerEventParams = Record<string, string | number | boolean>;

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
  }
}

/**
 * Push a non-PII event to Google Tag Manager's dataLayer.
 */
export function pushDataLayerEvent(
  event: string,
  params?: DataLayerEventParams,
): void {
  if (typeof window === "undefined") return;

  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    event,
    ...params,
  });
}
