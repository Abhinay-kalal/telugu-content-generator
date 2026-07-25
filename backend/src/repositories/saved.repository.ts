import { DatabaseService, supabaseAdmin } from '../database/supabase.service';

export interface SavedContent {
  id: string;
  user_id?: string;
  title: string;
  content: string;
  tags?: string[];
  category?: string;
  language?: string;
  created_at: Date | string;
}

export class SavedRepository {
  private db: DatabaseService;
  private readonly TABLE_NAME = 'saved_content';

  constructor() {
    this.db = new DatabaseService();
  }

  async findAll(): Promise<SavedContent[]> {
    const isPlaceholder = process.env.SUPABASE_URL?.includes('placeholder.supabase.co');
    if (isPlaceholder) {
      return [];
    }

    const { data, error } = await supabaseAdmin
      .from(this.TABLE_NAME)
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      throw new Error(`Failed to fetch saved content: ${error.message}`);
    }

    return data as SavedContent[];
  }

  async findById(id: string): Promise<SavedContent | null> {
    return this.db.findById<SavedContent>(this.TABLE_NAME, id);
  }

  async findByTitle(title: string): Promise<SavedContent | null> {
    const isPlaceholder = process.env.SUPABASE_URL?.includes('placeholder.supabase.co');
    if (isPlaceholder) {
      return null;
    }

    const { data, error } = await supabaseAdmin
      .from(this.TABLE_NAME)
      .select('*')
      .eq('title', title)
      .single();

    if (error) {
      if (error.code === 'PGRST116') return null; // Not found
      throw new Error(`Failed to fetch saved content by title: ${error.message}`);
    }

    return data as SavedContent;
  }

  async create(data: Omit<SavedContent, 'id' | 'created_at'>): Promise<SavedContent> {
    return this.db.insert<SavedContent>(this.TABLE_NAME, data as Record<string, unknown>);
  }

  async delete(id: string): Promise<boolean> {
    return this.db.remove(this.TABLE_NAME, id);
  }
}
