import { createClient, type SupabaseClient } from '@supabase/supabase-js';

const url = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

/** True only when both public env values exist. Never fake a backend. */
export const isBackendConfigured = Boolean(url && anonKey);

/** Returns null when env is missing, so callers must show a real error/empty state. */
export const supabase: SupabaseClient | null = isBackendConfigured ? createClient(url!, anonKey!) : null;
