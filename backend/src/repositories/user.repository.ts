import { DatabaseService, supabaseAdmin } from '../database/supabase.service';

export interface User {
  id: string;
  name?: string;
  email: string;
  created_at: Date | string;
  updated_at: Date | string;
}

export class UserRepository {
  private db: DatabaseService;
  private readonly TABLE_NAME = 'users';

  constructor() {
    this.db = new DatabaseService();
  }

  async findByEmail(email: string): Promise<User | null> {
    const isPlaceholder = process.env.SUPABASE_URL?.includes('placeholder.supabase.co');
    if (isPlaceholder) return null;

    const { data, error } = await supabaseAdmin
      .from(this.TABLE_NAME)
      .select('*')
      .eq('email', email)
      .single();

    if (error) {
      if (error.code === 'PGRST116') return null; // No rows found
      throw new Error(`Failed to fetch user by email: ${error.message}`);
    }

    return data as User;
  }

  async findById(id: string): Promise<User | null> {
    return this.db.findById<User>(this.TABLE_NAME, id);
  }

  async create(data: { name?: string; email: string }): Promise<User> {
    return this.db.insert<User>(this.TABLE_NAME, data as Record<string, unknown>);
  }

  async findOrCreate(email: string, name?: string): Promise<User> {
    const existingUser = await this.findByEmail(email);
    if (existingUser) {
      return existingUser;
    }
    
    // Only create if we didn't find one
    return this.create({ email, name });
  }
}
