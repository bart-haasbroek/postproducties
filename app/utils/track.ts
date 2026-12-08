type EventData = Record<string, string | number>;

declare global {
  interface Window {
    umami?: { track: (event: string, data?: EventData) => void };
  }
}

/**
 * Stuurt een event naar Umami (cookieloze statistieken). Doet niets als het script
 * niet geladen is: lokaal, op Netlify-previews of als een adblocker het tegenhoudt.
 */
export function track(event: string, data?: EventData) {
  if (import.meta.client) window.umami?.track(event, data);
}
