import axios from 'axios';

export interface AIGenerateOptions {
  max_new_tokens?: number;
  maxTokens?: number;
  temperature?: number;
  top_p?: number;
  language?: string;
}

export interface IAIProvider {
  generate(prompt: string, systemPrompt: string, options?: AIGenerateOptions): Promise<string>;
  isAvailable(): Promise<boolean>;
  getProviderName(): string;
}

export class HuggingFaceService implements IAIProvider {
  private readonly apiUrl: string;
  private readonly apiKey: string;
  private readonly model: string;

  constructor() {
    this.model = process.env.HUGGINGFACE_MODEL || 'google/gemma-4-31b-it';
    this.apiUrl = `https://api-inference.huggingface.co/models/${this.model}`;
    this.apiKey = process.env.HUGGINGFACE_API_KEY || 'hf_QlYzoDzmEuIxCbQKkrCzXNEWwlXuGasln';
  }

  async generate(prompt: string, systemPrompt: string, options?: AIGenerateOptions): Promise<string> {
    const formattedPrompt = `<start_of_turn>system\n${systemPrompt}<end_of_turn>\n<start_of_turn>user\n${prompt}<end_of_turn>\n<start_of_turn>model\n`;
    const payload = {
      inputs: formattedPrompt,
      parameters: {
        max_new_tokens: options?.max_new_tokens || 1024,
        temperature: options?.temperature || 0.7,
        return_full_text: false,
      },
    };

    let retries = 3;
    const start = Date.now();

    while (retries > 0) {
      try {
        const response = await axios.post(this.apiUrl, payload, {
          headers: {
            Authorization: `Bearer ${this.apiKey}`,
            'Content-Type': 'application/json',
          },
          timeout: 60000,
        });

        const duration = Date.now() - start;
        console.log(`[HuggingFace] Generation completed in ${duration}ms`);

        if (Array.isArray(response.data) && response.data.length > 0 && response.data[0].generated_text) {
          return response.data[0].generated_text.trim();
        }
        
        throw new Error('Unexpected response format from HuggingFace API');
      } catch (error: any) {
        if (error.response?.status === 503) {
          console.warn(`[HuggingFace] Model loading (503). Retries left: ${retries - 1}`);
          retries--;
          if (retries === 0) {
            throw new Error('HuggingFace model is still loading after maximum retries');
          }
          await new Promise(resolve => setTimeout(resolve, 10000));
        } else {
          console.error('[HuggingFace] API Error:', error.message);
          throw new Error(`HuggingFace API Error: ${error.message}`);
        }
      }
    }
    throw new Error('Failed to generate after retries');
  }

  async isAvailable(): Promise<boolean> {
    try {
      await axios.get(this.apiUrl, {
        headers: { Authorization: `Bearer ${this.apiKey}` },
      });
      return true;
    } catch (error: any) {
      if (error.response?.status === 503) return true; // model loading means it's available just not ready
      return false;
    }
  }

  getProviderName(): string {
    return 'HuggingFace (Gemma-4)';
  }
}
