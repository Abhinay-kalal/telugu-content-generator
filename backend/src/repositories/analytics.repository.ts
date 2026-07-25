import { DatabaseService, supabaseAdmin } from '../database/supabase.service';

export interface AnalyticsRecord {
  id: string;
  user_id?: string;
  template?: string;
  generation_time_ms?: number;
  ai_provider?: string;
  tokens_used?: number;
  language?: string;
  success?: boolean;
  created_at: Date | string;
}

export class AnalyticsRepository {
  private db: DatabaseService;
  private readonly TABLE_NAME = 'analytics';

  constructor() {
    this.db = new DatabaseService();
  }

  async track(data: Omit<AnalyticsRecord, 'id' | 'created_at'>): Promise<AnalyticsRecord> {
    return this.db.insert<AnalyticsRecord>(this.TABLE_NAME, data as Record<string, unknown>);
  }

  async getStats(): Promise<{
    totalGenerations: number;
    avgGenerationTime: number;
    topTemplates: { template: string; count: number }[];
    topLanguages: { language: string; count: number }[];
    providerUsage: { provider: string; count: number }[];
  }> {
    const isPlaceholder = process.env.SUPABASE_URL?.includes('placeholder.supabase.co');
    if (isPlaceholder) {
      return {
        totalGenerations: 0,
        avgGenerationTime: 0,
        topTemplates: [],
        topLanguages: [],
        providerUsage: []
      };
    }

    const { data: analytics, error } = await supabaseAdmin.from(this.TABLE_NAME).select('*');
    
    if (error || !analytics) {
      throw new Error(`Failed to fetch analytics stats: ${error?.message}`);
    }

    const totalGenerations = analytics.length;
    let totalTime = 0;
    const templateCounts: Record<string, number> = {};
    const languageCounts: Record<string, number> = {};
    const providerCounts: Record<string, number> = {};

    analytics.forEach((record: AnalyticsRecord) => {
      if (record.generation_time_ms) totalTime += record.generation_time_ms;
      if (record.template) templateCounts[record.template] = (templateCounts[record.template] || 0) + 1;
      if (record.language) languageCounts[record.language] = (languageCounts[record.language] || 0) + 1;
      if (record.ai_provider) providerCounts[record.ai_provider] = (providerCounts[record.ai_provider] || 0) + 1;
    });

    const avgGenerationTime = totalGenerations > 0 ? Math.round(totalTime / totalGenerations) : 0;

    const topTemplates = Object.entries(templateCounts)
      .map(([template, count]) => ({ template, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 5);

    const topLanguages = Object.entries(languageCounts)
      .map(([language, count]) => ({ language, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 5);

    const providerUsage = Object.entries(providerCounts)
      .map(([provider, count]) => ({ provider, count }))
      .sort((a, b) => b.count - a.count);

    return {
      totalGenerations,
      avgGenerationTime,
      topTemplates,
      topLanguages,
      providerUsage
    };
  }

  async getRecentActivity(limit: number = 10): Promise<AnalyticsRecord[]> {
    const isPlaceholder = process.env.SUPABASE_URL?.includes('placeholder.supabase.co');
    if (isPlaceholder) return [];

    const { data, error } = await supabaseAdmin
      .from(this.TABLE_NAME)
      .select('*')
      .order('created_at', { ascending: false })
      .limit(limit);

    if (error) {
      throw new Error(`Failed to fetch recent activity: ${error.message}`);
    }

    return data as AnalyticsRecord[];
  }
}
