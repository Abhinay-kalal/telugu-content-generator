import axios from 'axios';
import { IAIProvider, AIGenerateOptions } from './huggingface.service';

export class QwenService implements IAIProvider {
  private readonly apiUrl: string = 'https://dashscope.aliyuncs.com/compatible-mode/v1/chat/completions';
  private readonly apiKey: string;
  private readonly model: string;

  constructor() {
    this.apiKey = process.env.QWEN_API_KEY || 'placeholder';
    this.model = process.env.QWEN_MODEL || 'qwen-turbo';
  }

  async generate(prompt: string, systemPrompt: string, options?: AIGenerateOptions): Promise<string> {
    const payload = {
      model: this.model,
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: prompt }
      ],
      max_tokens: options?.max_new_tokens || 1024,
      temperature: options?.temperature || 0.7,
    };

    const start = Date.now();

    try {
      const response = await axios.post(this.apiUrl, payload, {
        headers: {
          Authorization: `Bearer ${this.apiKey}`,
          'Content-Type': 'application/json',
        },
        timeout: 60000,
      });

      const duration = Date.now() - start;
      console.log(`[Qwen] Generation completed in ${duration}ms`);

      if (response.data?.choices && response.data.choices.length > 0) {
        return response.data.choices[0].message.content.trim();
      }

      throw new Error('Unexpected response format from Qwen API');
    } catch (error: any) {
      console.error('[Qwen] API Error:', error.message);
      throw new Error(`Qwen API Error: ${error.message}`);
    }
  }

  async isAvailable(): Promise<boolean> {
    return this.apiKey !== 'placeholder' && this.apiKey.trim().length > 0;
  }

  getProviderName(): string {
    return 'Qwen';
  }
}
