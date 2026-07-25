import { createClient } from '@supabase/supabase-js';
import { SUPABASE_URL, SUPABASE_ANON_KEY, SUPABASE_SERVICE_ROLE_KEY } from './env.config';

const isPlaceholder = (url: string, key: string) => 
  url.includes('placeholder.supabase.co') || key === 'placeholder';

if (isPlaceholder(SUPABASE_URL, SUPABASE_ANON_KEY)) {
  console.warn('⚠️ Supabase credentials are placeholders. Database operations will fail.');
}

export const supabaseAnon = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
  auth: { persistSession: false }
});

export const supabaseAdmin = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, {
  auth: { persistSession: false }
});

export const testSupabaseConnection = async (): Promise<{ connected: boolean; latencyMs: number; error?: string }> => {
  const start = Date.now();
  try {
    const { error } = await supabaseAnon.from('health_check').select('*').limit(1).maybeSingle();
    const latencyMs = Date.now() - start;
    if (error && error.code !== '42P01') { 
      return { connected: false, latencyMs, error: error.message };
    }
    return { connected: true, latencyMs };
  } catch (err: any) {
    return { connected: false, latencyMs: Date.now() - start, error: err?.message || 'Connection failed' };
  }
};
