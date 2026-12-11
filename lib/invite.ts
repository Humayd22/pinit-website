import { supabase } from '@/lib/supabase';

export interface InviteOwner {
  name: string | null;
  photo: string | null;
}

/**
 * Who an invite / profile code belongs to: first name and photo only
 * (the get_invite database function never returns anything else).
 */
export async function getInviteOwner(code: string): Promise<InviteOwner | null> {
  if (!/^[a-zA-Z0-9]{4,20}$/.test(code)) return null;
  const { data, error } = await supabase.rpc('get_invite', { p_code: code });
  if (error || !data) return null;
  const row = data as { name: string | null; profile_picture_url: string | null };
  return { name: row.name, photo: row.profile_picture_url };
}
