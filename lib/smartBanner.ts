import type { Metadata } from "next";
import { APP_STORE_ID } from "./storeLinks";

/**
 * iOS Safari's Smart App Banner. With `link`, the banner's "Open" passes that
 * pinit link to the app (used by the link pages in Phase 4).
 *   export const metadata = { ...smartBanner("https://pinit.website/location/…") }
 */
export function smartBanner(link?: string): Pick<Metadata, "itunes"> {
  return { itunes: { appId: APP_STORE_ID, ...(link ? { appArgument: link } : {}) } };
}
