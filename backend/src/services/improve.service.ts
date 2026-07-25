import { AIRouterService, Category } from './ai/aiRouter.service';
import { HuggingFaceService } from './ai/huggingface.service';
import { QwenService } from './ai/qwen.service';
import { TranslateService } from './translate.service';

export type Language = 'telugu' | 'english' | 'tanglish';
export type Tone = 'professional' | 'friendly' | 'enthusiastic' | 'persuasive' | 'witty' | 'educational' | 'emotional';

export class ImproveService {
  private aiRouter: AIRouterService;
  private translateService: TranslateService;

  constructor(aiRouter?: AIRouterService, translateService?: TranslateService) {
    const hfService = new HuggingFaceService();
    const qwenService = new QwenService();
    this.aiRouter = aiRouter ?? new AIRouterService(hfService, qwenService);
    this.translateService = translateService ?? new TranslateService();
  }

  async improve(
    content: string,
    instruction: string,
    language: Language,
    category: Category = 'blog'
  ): Promise<{ improvedContent: string; changes: string[]; durationMs: number }> {
    const prompt = `Improve the following content based on this instruction: "${instruction}". Content:\n${content}`;
    const res = await this.aiRouter.generateWithFallback(
      category,
      prompt,
      `You are an expert content editor for ${language}. Output the improved content followed by a summary of changes.`
    );

    return {
      improvedContent: res.text,
      changes: ['Improved based on instruction'],
      durationMs: res.durationMs,
    };
  }

  async rephrase(content: string, language: Language): Promise<string> {
    const res = await this.aiRouter.generateWithFallback(
      'blog',
      `Rephrase this content keeping the original meaning: ${content}`,
      `You are an expert writer in ${language}.`
    );
    return res.text;
  }

  async changeTone(content: string, targetTone: Tone, language: Language): Promise<string> {
    const res = await this.aiRouter.generateWithFallback(
      'blog',
      `Rewrite this content with a ${targetTone} tone: ${content}`,
      `You are an expert writer in ${language}.`
    );
    return res.text;
  }

  async expand(content: string, language: Language): Promise<string> {
    const res = await this.aiRouter.generateWithFallback(
      'blog',
      `Expand this content with more details: ${content}`,
      `You are an expert writer in ${language}.`
    );
    return res.text;
  }

  async compress(content: string, language: Language): Promise<string> {
    const res = await this.aiRouter.generateWithFallback(
      'blog',
      `Make this content shorter and more concise: ${content}`,
      `You are an expert writer in ${language}.`
    );
    return res.text;
  }
}
