import { DatabaseService, supabaseAdmin } from '../database/supabase.service';

export interface Template {
  id: string;
  title: string;
  category: string;
  description?: string;
  system_prompt?: string;
  icon_name?: string;
  estimated_time?: string;
  default_platform?: string;
  popular?: boolean;
  created_at?: Date | string;
}

export class TemplatesRepository {
  private db: DatabaseService;
  private readonly TABLE_NAME = 'templates';

  constructor() {
    this.db = new DatabaseService();
  }

  async findAll(): Promise<Template[]> {
    const isPlaceholder = process.env.SUPABASE_URL?.includes('placeholder.supabase.co');
    if (isPlaceholder) {
      return this.getDefaultTemplates();
    }

    const { data, error } = await supabaseAdmin
      .from(this.TABLE_NAME)
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      throw new Error(`Failed to fetch templates: ${error.message}`);
    }

    return data as Template[];
  }

  async findByCategory(category: string): Promise<Template[]> {
    const isPlaceholder = process.env.SUPABASE_URL?.includes('placeholder.supabase.co');
    if (isPlaceholder) {
      return this.getDefaultTemplates().filter(t => t.category === category);
    }

    return this.db.query<Template>(this.TABLE_NAME, { category });
  }

  async findById(id: string): Promise<Template | null> {
    const isPlaceholder = process.env.SUPABASE_URL?.includes('placeholder.supabase.co');
    if (isPlaceholder) {
      return this.getDefaultTemplates().find(t => t.id === id) || null;
    }

    return this.db.findById<Template>(this.TABLE_NAME, id);
  }

  async seedDefaultTemplates(): Promise<void> {
    const isPlaceholder = process.env.SUPABASE_URL?.includes('placeholder.supabase.co');
    if (isPlaceholder) return; // Can't seed a placeholder

    const existing = await this.findAll();
    if (existing.length > 0) {
      return; // Already seeded
    }

    const templates = this.getDefaultTemplates().map(({ id, created_at, ...rest }) => rest);
    
    for (const template of templates) {
      await this.db.insert(this.TABLE_NAME, template as Record<string, unknown>);
    }
  }

  private getDefaultTemplates(): Template[] {
    return [
      {
        id: '1',
        title: 'Instagram Reels Script',
        category: 'social',
        description: 'Create highly engaging Instagram reel scripts with hook, body, and CTA.',
        system_prompt: 'You are an expert Instagram content creator. Write a compelling reel script with a hook, main content, and a strong CTA.',
        icon_name: 'instagram',
        estimated_time: '30s',
        default_platform: 'instagram',
        popular: true
      },
      {
        id: '2',
        title: 'YouTube Video Script',
        category: 'video',
        description: 'Comprehensive YouTube video script with intro, body, and outro.',
        system_prompt: 'You are a veteran YouTube scriptwriter. Create an engaging video script that maximizes viewer retention.',
        icon_name: 'youtube',
        estimated_time: '60s',
        default_platform: 'youtube',
        popular: true
      },
      {
        id: '3',
        title: 'Teacher Lesson Plan',
        category: 'education',
        description: 'Structured lesson plans for teachers and educators.',
        system_prompt: 'You are an experienced educator. Create a clear, engaging, and comprehensive lesson plan for the given topic.',
        icon_name: 'teacher',
        estimated_time: '45s',
        default_platform: 'none',
        popular: false
      },
      {
        id: '4',
        title: 'Business Proposal',
        category: 'business',
        description: 'Professional business proposals and pitches.',
        system_prompt: 'You are a top-tier business consultant. Write a persuasive and professional business proposal for the provided scenario.',
        icon_name: 'business',
        estimated_time: '60s',
        default_platform: 'none',
        popular: false
      },
      {
        id: '5',
        title: 'Festival Greeting',
        category: 'social',
        description: 'Warm and culturally appropriate festival greetings.',
        system_prompt: 'You are a creative writer specializing in cultural greetings. Write a warm and celebratory festival message.',
        icon_name: 'festival',
        estimated_time: '15s',
        default_platform: 'whatsapp',
        popular: true
      },
      {
        id: '6',
        title: 'SEO Blog Post',
        category: 'blog',
        description: 'SEO-optimized blog posts with keywords and proper structure.',
        system_prompt: 'You are an expert SEO copywriter. Write an optimized blog post with proper headings, keywords, and engaging content.',
        icon_name: 'seo',
        estimated_time: '90s',
        default_platform: 'web',
        popular: true
      },
      {
        id: '7',
        title: 'LinkedIn Post',
        category: 'social',
        description: 'Professional LinkedIn posts for networking and thought leadership.',
        system_prompt: 'You are a personal branding expert. Write an engaging LinkedIn post that encourages discussion and networking.',
        icon_name: 'linkedin',
        estimated_time: '30s',
        default_platform: 'linkedin',
        popular: true
      },
      {
        id: '8',
        title: 'Public Speech',
        category: 'event',
        description: 'Inspiring speeches for public events or ceremonies.',
        system_prompt: 'You are an expert speechwriter. Write an inspiring and impactful speech tailored to the specified audience and occasion.',
        icon_name: 'speech',
        estimated_time: '60s',
        default_platform: 'none',
        popular: false
      }
    ];
  }
}
