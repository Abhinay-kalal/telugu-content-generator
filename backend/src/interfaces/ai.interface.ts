import { Language } from '../types/copilot.types';

export interface AIGenerateOptions {
  maxTokens: number;
  temperature: number;
  language: Language;
}

export interface IAIProvider {
  generate(prompt: string, systemPrompt: string, options: AIGenerateOptions): Promise<string>;
  isAvailable(): Promise<boolean>;
  getProviderName(): string;
}

export interface IGenerateRequest {
  prompt: string;
  category: string;
  language: Language;
  tone: string;
  length: string;
  emojiLevel: string;
}

export interface IGenerateResponse {
  title?: string;
  content: string;
  hashtags?: string[];
  seoKeywords?: string[];
  callToAction?: string;
  imagePrompt?: string;
}
