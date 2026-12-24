import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL?.trim();
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY?.trim();

const looksValidUrl =
  Boolean(supabaseUrl) &&
  supabaseUrl.startsWith('https://') &&
  !supabaseUrl.includes('your-project-id');

const looksValidKey =
  Boolean(supabaseAnonKey) &&
  supabaseAnonKey.length > 20 &&
  !supabaseAnonKey.includes('your-supabase-anon-key');

export const isSupabaseConfigured = looksValidUrl && looksValidKey;

export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseAnonKey, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true,
      },
    })
  : null;

/**
 * Translates common Supabase / Postgres errors into friendly user-facing messages.
 */
export function formatRsvpError(error) {
  if (!error) return 'Unable to submit your RSVP right now. Please try again shortly.';

  const code = error.code || '';
  const msg = (error.message || '').toLowerCase();

  if (code === '23505' || msg.includes('duplicate') || msg.includes('unique')) {
    return 'This RSVP has already been submitted. Thank you!';
  }

  if (code === '23514' || msg.includes('check constraint')) {
    return 'Please double-check your name and guest count (1–20).';
  }

  if (code === '42501' || msg.includes('row-level security')) {
    return 'RSVP submissions are temporarily unavailable due to database permissions. Please check the Supabase RLS setup.';
  }

  if (msg.includes('failed to fetch') || msg.includes('network')) {
    return 'Network connection issue. Please check your internet connection and try again.';
  }

  return error.message || 'Something went wrong while saving your RSVP. Please try again.';
}
