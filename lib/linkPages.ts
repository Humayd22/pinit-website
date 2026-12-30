// Shared helpers for the link pages (/location, /add, /invite, /u).

export type SearchParams = { [key: string]: string | string[] | undefined };

/** One query value, trimmed and length-capped; undefined if missing or repeated */
export const pick = (params: SearchParams, key: string, max: number) => {
  const value = params[key];
  return typeof value === "string" && value.trim() ? value.trim().slice(0, max) : undefined;
};

/** The ?src= and ?campaign= tags, kept so they survive into the store links */
export const tracking = (params: SearchParams) => ({
  src: pick(params, "src", 100),
  campaign: pick(params, "campaign", 100),
});

/**
 * This page's own full link, in the https://pinit.website/... form the app accepts,
 * with only the query values we know about (in a fixed order).
 */
export function pageLink(path: string, values: Record<string, string | undefined>) {
  const q = new URLSearchParams();
  for (const [k, v] of Object.entries(values)) if (v) q.set(k, v);
  const query = q.toString();
  return `https://pinit.website${path}${query ? `?${query}` : ""}`;
}

/** The same link for the installed app: pinit://location/<id>?… */
export const schemeLink = (link: string) => link.replace(/^https:\/\/pinit\.website\//, "pinit://");

/** First letter for the round avatar */
export const initialOf = (name: string | null | undefined) => (name ?? "").trim().charAt(0).toUpperCase();

/** "persian_restaurant" → "Persian restaurant" */
export const prettyType = (t: string | null | undefined) => {
  if (!t) return undefined;
  const s = t.replace(/_/g, " ").trim();
  return s ? s.charAt(0).toUpperCase() + s.slice(1) : undefined;
};

/** Link pages are personal: keep them out of search results */
export const NOINDEX = { index: false, follow: false } as const;
