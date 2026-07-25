import { v4 as uuidv4 } from 'uuid';
import { AIRouterService } from './ai/aiRouter.service';
import { HuggingFaceService } from './ai/huggingface.service';
import { QwenService } from './ai/qwen.service';
import { TranslateService } from './translate.service';
import { HistoryRepository } from '../repositories/history.repository';
import { AnalyticsRepository } from '../repositories/analytics.repository';
import { buildFullPrompt } from '../prompts/index';
import { parseGeneratedContent } from '../utils/parseAIOutput.util';
import { logger } from '../utils/logger.util';

export interface IGenerateRequest {
  category: 'instagram' | 'youtube' | 'linkedin' | 'teacher' | 'business' | 'festival' | 'speech' | 'blog' | 'email' | 'whatsapp';
  platform: string;
  language: 'telugu' | 'english' | 'tanglish';
  tone: 'professional' | 'friendly' | 'enthusiastic' | 'persuasive' | 'witty' | 'educational' | 'emotional';
  length: 'short' | 'medium' | 'detailed';
  emojiLevel: 'none' | 'low' | 'moderate' | 'high';
  description: string;
  targetAudience?: string;
  businessName?: string;
  location?: string;
  keywords?: string;
  templateId?: string;
  userId?: string;
}

export interface GeneratedOutput {
  id: string;
  title: string;
  content: string;
  hashtags: string[];
  seoKeywords: string[];
  callToAction: string;
  imagePrompt: string;
  translation?: string;
  category: string;
  platform: string;
  language: string;
  provider: string;
  durationMs: number;
  createdAt: string;
  isSaved: boolean;
}

export class GenerateService {
  private aiRouter: AIRouterService;
  private translateService: TranslateService;
  private historyRepository: HistoryRepository;
  private analyticsRepository: AnalyticsRepository;

  constructor() {
    const hfService = new HuggingFaceService();
    const qwenService = new QwenService();
    this.aiRouter = new AIRouterService(hfService, qwenService);
    this.translateService = new TranslateService();
    this.historyRepository = new HistoryRepository();
    this.analyticsRepository = new AnalyticsRepository();
  }

  async generate(request: IGenerateRequest): Promise<GeneratedOutput> {
    logger.info(`[GenerateService] Generating content for category: ${request.category}, language: ${request.language}`);

    // 1. Build structured prompt from prompt registry
    const { system, user } = buildFullPrompt(
      request.category,
      {
        description: request.description,
        language: request.language,
        tone: request.tone,
        emojiLevel: request.emojiLevel,
        targetAudience: request.targetAudience,
        businessName: request.businessName,
        location: request.location,
        keywords: request.keywords,
        platform: request.platform,
      },
      request.language,
      request.tone,
      request.length,
      request.emojiLevel
    );

    // 2. Route to AI provider and generate
    const { text: rawText, provider, durationMs } = await this.aiRouter.generateWithFallback(
      request.category,
      user,
      system,
      {
        maxTokens: request.length === 'short' ? 512 : request.length === 'medium' ? 1024 : 2048,
        temperature: request.tone === 'enthusiastic' ? 0.85 : 0.7,
        language: request.language,
      }
    );

    // 3. Parse structured output
    const parsed = parseGeneratedContent(rawText, request.category, request.language);

    // 4. Add translation note if needed
    let translation: string | undefined;
    if (request.language === 'tanglish') {
      translation = `[Tanglish version] ${parsed.content.substring(0, 100)}...`;
    }

    const id = uuidv4();
    const createdAt = new Date().toISOString();

    const output: GeneratedOutput = {
      id,
      title: parsed.title || `${request.category} Content — ${new Date().toLocaleDateString('en-IN')}`,
      content: parsed.content || rawText,
      hashtags: parsed.hashtags,
      seoKeywords: parsed.seoKeywords,
      callToAction: parsed.callToAction,
      imagePrompt: parsed.imagePrompt,
      translation,
      category: request.category,
      platform: request.platform,
      language: request.language,
      provider,
      durationMs,
      createdAt,
      isSaved: false,
    };

    // 5. Save to history (non-blocking)
    this.historyRepository.create({
      user_id: request.userId,
      template: request.category,
      platform: request.platform,
      language: request.language,
      tone: request.tone,
      prompt: request.description,
      generated_content: output.content,
      hashtags: output.hashtags,
      seo_keywords: output.seoKeywords,
      cta: output.callToAction,
      image_prompt: output.imagePrompt,
      ai_provider: provider,
      generation_time_ms: durationMs,
    }).catch((err: Error) => logger.warn('Failed to save to history:', { error: err.message }));

    // 6. Track analytics (non-blocking)
    this.analyticsRepository.track({
      user_id: request.userId,
      template: request.category,
      generation_time_ms: durationMs,
      ai_provider: provider,
      language: request.language,
      success: true,
    }).catch((err: Error) => logger.warn('Failed to track analytics:', { error: err.message }));

    logger.info(`[GenerateService] Content generated in ${durationMs}ms via ${provider}`);
    return output;
  }

  async generateFromTemplate(
    templateId: string,
    description: string,
    options: Partial<IGenerateRequest>
  ): Promise<GeneratedOutput> {
    return this.generate({
      category: (options.category as IGenerateRequest['category']) ?? 'blog',
      platform: options.platform ?? 'web',
      language: options.language ?? 'english',
      tone: options.tone ?? 'friendly',
      length: options.length ?? 'medium',
      emojiLevel: options.emojiLevel ?? 'low',
      description,
      templateId,
      userId: options.userId,
      targetAudience: options.targetAudience,
      businessName: options.businessName,
      location: options.location,
      keywords: options.keywords,
    });
  }
}
