import { AIRouterService } from './ai/aiRouter.service';
import { HuggingFaceService } from './ai/huggingface.service';
import { QwenService } from './ai/qwen.service';

export type Language = 'telugu' | 'english' | 'tanglish';

export interface SEOAssistantInput {
  topic: string;
  platform?: string;
  language: Language;
  contentType?: string;
}

export interface SEOAssistantOutput {
  id?: string;
  topic?: string;
  title: string;
  seoTitle?: string;
  description: string;
  metaDescription?: string;
  slug: string;
  keywords: {
    primary: string[];
    secondary: string[];
    lsi: string[];
  };
  focusKeywords?: string[];
  youtubeTags?: string[];
  hashtags?: string[];
  createdAt?: string;
}

export class SEOService {
  private aiRouter: AIRouterService;

  constructor(aiRouter?: AIRouterService) {
    const hfService = new HuggingFaceService();
    const qwenService = new QwenService();
    this.aiRouter = aiRouter ?? new AIRouterService(hfService, qwenService);
  }

  async generateSEO(input: SEOAssistantInput): Promise<SEOAssistantOutput> {
    const metaTags = await this.generateMetaTags(input.topic, input.language ?? 'english');
    const keywords = await this.generateKeywords(input.topic, input.language ?? 'english');
    return {
      id: Math.random().toString(36).substring(7),
      topic: input.topic,
      title: metaTags.title,
      seoTitle: metaTags.title,
      description: metaTags.description,
      metaDescription: metaTags.description,
      slug: metaTags.slug,
      keywords,
      focusKeywords: keywords.primary,
      youtubeTags: [...keywords.primary, ...keywords.secondary],
      hashtags: keywords.primary.map((k) => `#${k.replace(/\s+/g, '')}`),
      createdAt: new Date().toISOString(),
    };
  }

  async generateMetaTags(
    topic: string,
    language: Language
  ): Promise<{ title: string; description: string; slug: string }> {
    const prompt = `Generate SEO meta tags (title, description, slug) for topic: ${topic} in ${language} language. Return JSON format with keys: title, description, slug.`;
    const res = await this.aiRouter.generateWithFallback(
      'seo',
      prompt,
      'You are an SEO expert. Output only JSON.',
      { max_new_tokens: 300 }
    );
    try {
      return JSON.parse(res.text.replace(/```json/g, '').replace(/```/g, ''));
    } catch {
      return {
        title: `${topic} — Telugu Content Guide`,
        description: `Explore complete insights and tips about ${topic}. Optimized for search visibility.`,
        slug: topic.toLowerCase().replace(/[^\w\s-]/g, '').replace(/\s+/g, '-'),
      };
    }
  }

  async generateKeywords(
    topic: string,
    language: Language
  ): Promise<{ primary: string[]; secondary: string[]; lsi: string[] }> {
    const prompt = `Generate SEO keywords for topic: ${topic} in ${language}. Return JSON with keys: primary (array), secondary (array), lsi (array).`;
    const res = await this.aiRouter.generateWithFallback(
      'seo',
      prompt,
      'You are an SEO expert. Output only JSON.',
      { max_new_tokens: 300 }
    );
    try {
      return JSON.parse(res.text.replace(/```json/g, '').replace(/```/g, ''));
    } catch {
      return {
        primary: [topic, `${topic} telugu`],
        secondary: [`${topic} tips`, `${topic} guide`],
        lsi: [`learn ${topic}`, `${topic} online`],
      };
    }
  }

  async analyzeKeywordDensity(content: string, keywords: string[]): Promise<Record<string, number>> {
    const density: Record<string, number> = {};
    const words = content.toLowerCase().split(/\s+/);
    keywords.forEach((kw) => {
      const kwLower = kw.toLowerCase();
      const count = words.filter((w) => w.includes(kwLower)).length;
      density[kw] = words.length > 0 ? count / words.length : 0;
    });
    return density;
  }
}
