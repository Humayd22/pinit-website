import { cache } from "react";
import { supabase } from "@/lib/supabase";
import { prettyType } from "@/lib/linkPages";

/**
 * What a shared-place page is allowed to show. Read on the server through the
 * get_shared_location database function, which only returns a pin while it is
 * shared and leaves out the note, rating and photos unless the sharer chose
 * "Include my notes & photos". From its answer we keep only these fields, so
 * nothing else (ids, invite codes, coordinates…) ever reaches the browser.
 */
export interface SharedPlace {
  name: string;
  /** e.g. "Persian restaurant · Dubai" */
  meta: string;
  /** The sharer's note: only present when they shared their details */
  note: string | null;
  /** First photo: only present when they shared their details */
  photo: string | null;
  /** The sharer's first name, if their profile has one */
  sharer: string | null;
}

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

type Row = {
  location_name?: string | null;
  business_name?: string | null;
  place_type?: string | null;
  category_name?: string | null;
  city?: string | null;
  country?: string | null;
  share_details?: boolean | null;
  user_notes?: string | null;
  photos?: string[] | null;
  shared_by_name?: string | null;
};

// cache(): the page and its metadata share one database call per request
export const getSharedPlace = cache(async (id: string): Promise<SharedPlace | null> => {
  if (!UUID.test(id)) return null;
  const { data, error } = await supabase.rpc("get_shared_location", { p_id: id });
  if (error || !data) return null;
  const row = data as Row;
  const name = (row.business_name || row.location_name || "").trim();
  if (!name) return null;
  const details = row.share_details === true; // belt and braces: the function already blanks these
  const kind = prettyType(row.place_type) ?? row.category_name ?? undefined;
  const area = row.city ?? row.country ?? undefined;
  const photo = details ? row.photos?.find((p) => typeof p === "string" && p.startsWith("https://gzcsjvevdngjiuxzgsek.supabase.co/")) ?? null : null;
  return {
    name,
    meta: [kind, area].filter(Boolean).join(" · "),
    note: details && row.user_notes?.trim() ? row.user_notes.trim() : null,
    photo,
    sharer: row.shared_by_name?.trim() || null,
  };
});
