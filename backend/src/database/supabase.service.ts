import { createClient, SupabaseClient } from '@supabase/supabase-js';

// We import config this way, assuming environment variables are set up
const supabaseUrl = process.env.SUPABASE_URL || 'https://placeholder.supabase.co';
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || 'placeholder_key';

export const supabaseAdmin: SupabaseClient = createClient(supabaseUrl, supabaseKey);

const isPlaceholder = supabaseUrl.includes('placeholder.supabase.co');

export async function testSupabaseConnection(): Promise<{ connected: boolean; latencyMs: number; error?: string }> {
  const start = Date.now();
  if (isPlaceholder) {
    return { connected: false, latencyMs: 0, error: 'Using placeholder Supabase URL' };
  }
  
  try {
    const { error } = await supabaseAdmin.from('templates').select('id').limit(1);
    const latencyMs = Date.now() - start;
    
    if (error) {
      return { connected: false, latencyMs, error: error.message };
    }
    
    return { connected: true, latencyMs };
  } catch (err: any) {
    return { connected: false, latencyMs: Date.now() - start, error: err.message };
  }
}

export class DatabaseService {
  async query<T>(table: string, filters?: Record<string, unknown>): Promise<T[]> {
    if (isPlaceholder) {
      console.warn(`[Supabase Mock] query on ${table}`, filters);
      return [] as T[];
    }
    
    let queryBuilder = supabaseAdmin.from(table).select('*');
    
    if (filters) {
      for (const [key, value] of Object.entries(filters)) {
        if (value !== undefined && value !== null) {
          queryBuilder = queryBuilder.eq(key, value);
        }
      }
    }
    
    const { data, error } = await queryBuilder;
    
    if (error) {
      throw new Error(`Supabase query error: ${error.message}`);
    }
    
    return data as T[];
  }

  async insert<T>(table: string, data: Record<string, unknown>): Promise<T> {
    if (isPlaceholder) {
      console.warn(`[Supabase Mock] insert on ${table}`, data);
      return { id: 'mock-id', ...data } as unknown as T;
    }
    
    const { data: result, error } = await supabaseAdmin
      .from(table)
      .insert(data)
      .select()
      .single();
      
    if (error) {
      throw new Error(`Supabase insert error: ${error.message}`);
    }
    
    return result as T;
  }

  async update<T>(table: string, id: string, data: Record<string, unknown>): Promise<T> {
    if (isPlaceholder) {
      console.warn(`[Supabase Mock] update on ${table} id ${id}`, data);
      return { id, ...data } as unknown as T;
    }
    
    const { data: result, error } = await supabaseAdmin
      .from(table)
      .update(data)
      .eq('id', id)
      .select()
      .single();
      
    if (error) {
      throw new Error(`Supabase update error: ${error.message}`);
    }
    
    return result as T;
  }

  async remove(table: string, id: string): Promise<boolean> {
    if (isPlaceholder) {
      console.warn(`[Supabase Mock] remove on ${table} id ${id}`);
      return true;
    }
    
    const { error } = await supabaseAdmin
      .from(table)
      .delete()
      .eq('id', id);
      
    if (error) {
      throw new Error(`Supabase delete error: ${error.message}`);
    }
    
    return true;
  }

  async findById<T>(table: string, id: string): Promise<T | null> {
    if (isPlaceholder) {
      console.warn(`[Supabase Mock] findById on ${table} id ${id}`);
      return null;
    }
    
    const { data, error } = await supabaseAdmin
      .from(table)
      .select('*')
      .eq('id', id)
      .single();
      
    if (error) {
      if (error.code === 'PGRST116') { // No rows found
        return null;
      }
      throw new Error(`Supabase findById error: ${error.message}`);
    }
    
    return data as T;
  }
}
