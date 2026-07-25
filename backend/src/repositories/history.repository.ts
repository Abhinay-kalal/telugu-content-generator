import { DatabaseService, supabaseAdmin } from '../database/supabase.service';

export interface ContentHistory {
  id: string;
  user_id?: string;
  template: string;
  platform?: string;
  language: string;
  tone?: string;
  prompt: string;
  generated_content: string;
  hashtags?: string[];
  seo_keywords?: string[];
  cta?: string;
  image_prompt?: string;
  ai_provider?: string;
  generation_time_ms?: number;
  created_at: Date | string;
}

export interface IHistoryRepository {
  findAll(filters?: { template?: string; language?: string; platform?: string; startDate?: string; endDate?: string; limit?: number; page?: number }): Promise<ContentHistory[]>;
  findById(id: string): Promise<ContentHistory | null>;
  create(data: Omit<ContentHistory, 'id' | 'created_at'>): Promise<ContentHistory>;
  delete(id: string): Promise<boolean>;
  deleteAll(): Promise<boolean>;
}

export class HistoryRepository implements IHistoryRepository {
  private db: DatabaseService;
  private readonly TABLE_NAME = 'content_history';

  constructor() {
    this.db = new DatabaseService();
  }

  async findAll(filters?: { template?: string; language?: string; platform?: string; startDate?: string; endDate?: string; limit?: number; page?: number }): Promise<ContentHistory[]> {
    const isPlaceholder = process.env.SUPABASE_URL?.includes('placeholder.supabase.co');
    if (isPlaceholder) {
      return [];
    }

    let queryBuilder = supabaseAdmin.from(this.TABLE_NAME).select('*');

    if (filters) {
      if (filters.template) queryBuilder = queryBuilder.eq('template', filters.template);
      if (filters.language) queryBuilder = queryBuilder.eq('language', filters.language);
      if (filters.platform) queryBuilder = queryBuilder.eq('platform', filters.platform);
      if (filters.startDate) queryBuilder = queryBuilder.gte('created_at', filters.startDate);
      if (filters.endDate) queryBuilder = queryBuilder.lte('created_at', filters.endDate);
      
      if (filters.limit) {
        const limit = filters.limit;
        const page = filters.page || 1;
        const offset = (page - 1) * limit;
        queryBuilder = queryBuilder.range(offset, offset + limit - 1);
      }
    }

    queryBuilder = queryBuilder.order('created_at', { ascending: false });

    const { data, error } = await queryBuilder;

    if (error) {
      throw new Error(`Failed to fetch history: ${error.message}`);
    }

    return data as ContentHistory[];
  }

  async findById(id: string): Promise<ContentHistory | null> {
    return this.db.findById<ContentHistory>(this.TABLE_NAME, id);
  }

  async create(data: Omit<ContentHistory, 'id' | 'created_at'>): Promise<ContentHistory> {
    return this.db.insert<ContentHistory>(this.TABLE_NAME, data as Record<string, unknown>);
  }

  async delete(id: string): Promise<boolean> {
    return this.db.remove(this.TABLE_NAME, id);
  }

  async deleteAll(): Promise<boolean> {
    const isPlaceholder = process.env.SUPABASE_URL?.includes('placeholder.supabase.co');
    if (isPlaceholder) return true;

    const { error } = await supabaseAdmin.from(this.TABLE_NAME).delete().neq('id', '00000000-0000-0000-0000-000000000000'); // Dummy condition to delete all
    
    if (error) {
      throw new Error(`Failed to delete all history: ${error.message}`);
    }
    
    return true;
  }
}
