import { IAIProvider, AIGenerateOptions } from './huggingface.service';
import { HuggingFaceService } from './huggingface.service';
import { QwenService } from './qwen.service';

export type Category = 'instagram' | 'youtube' | 'linkedin' | 'teacher' | 'business' | 'festival' | 'speech' | 'blog' | 'email' | 'whatsapp' | 'seo';

export class AIRouterService {
  private huggingFaceService: HuggingFaceService;
  private qwenService: QwenService;

  constructor(huggingFaceService: HuggingFaceService, qwenService: QwenService) {
    this.huggingFaceService = huggingFaceService;
    this.qwenService = qwenService;
  }

  async route(category: Category): Promise<IAIProvider> {
    const qwenAvailable = await this.qwenService.isAvailable();
    if (qwenAvailable && ['teacher', 'speech', 'youtube', 'seo'].includes(category)) {
      return this.qwenService;
    }
    return this.huggingFaceService;
  }

  async generateWithFallback(
    category: Category,
    prompt: string,
    systemPrompt: string,
    options?: AIGenerateOptions
  ): Promise<{ text: string; provider: string; durationMs: number }> {
    const primaryProvider = await this.route(category);
    const secondaryProvider = primaryProvider instanceof QwenService ? this.huggingFaceService : this.qwenService;
    
    const start = Date.now();
    try {
      console.log(`[AIRouter] Using primary provider: ${primaryProvider.getProviderName()}`);
      const text = await primaryProvider.generate(prompt, systemPrompt, options);
      const durationMs = Date.now() - start;
      return { text, provider: primaryProvider.getProviderName(), durationMs };
    } catch (error: any) {
      console.warn(`[AIRouter] Primary provider failed: ${error.message}. Falling back to ${secondaryProvider.getProviderName()}`);
      
      const fallbackStart = Date.now();
      try {
        const text = await secondaryProvider.generate(prompt, systemPrompt, options);
        const durationMs = Date.now() - fallbackStart;
        return { text, provider: secondaryProvider.getProviderName(), durationMs };
      } catch (fallbackError: any) {
        throw new Error(`All AI providers failed. Last error: ${fallbackError.message}`);
      }
    }
  }
}
