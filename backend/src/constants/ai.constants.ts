import { Category } from '../types/copilot.types';

export const HUGGINGFACE_MODELS = {
  GEMMA: 'google/gemma-4-31b-it',
  MISTRAL: 'mistralai/Mistral-7B-Instruct-v0.2',
};

export const QWEN_MODELS = {
  TURBO: 'qwen-turbo',
  PLUS: 'qwen-plus',
  MAX: 'qwen-max',
};

export enum AI_PROVIDER {
  HUGGINGFACE = 'huggingface',
  QWEN = 'qwen',
}

export const CATEGORY_TO_PROVIDER: Record<Category, AI_PROVIDER> = {
  instagram: AI_PROVIDER.HUGGINGFACE,
  business: AI_PROVIDER.HUGGINGFACE,
  linkedin: AI_PROVIDER.HUGGINGFACE,
  festival: AI_PROVIDER.HUGGINGFACE,
  blog: AI_PROVIDER.HUGGINGFACE,
  email: AI_PROVIDER.HUGGINGFACE,
  whatsapp: AI_PROVIDER.HUGGINGFACE,
  teacher: AI_PROVIDER.QWEN,
  speech: AI_PROVIDER.QWEN,
  youtube: AI_PROVIDER.QWEN,
  seo: AI_PROVIDER.QWEN,
};

export const MAX_TOKENS: Record<Category, number> = {
  instagram: 300,
  youtube: 800,
  linkedin: 500,
  teacher: 1000,
  business: 800,
  festival: 300,
  speech: 1200,
  blog: 1500,
  email: 400,
  whatsapp: 200,
  seo: 500,
};

export const TEMPERATURE: Record<Category, number> = {
  instagram: 0.7,
  youtube: 0.6,
  linkedin: 0.5,
  teacher: 0.3,
  business: 0.4,
  festival: 0.8,
  speech: 0.6,
  blog: 0.6,
  email: 0.4,
  whatsapp: 0.7,
  seo: 0.3,
};

export const GENERATION_TIMEOUT_MS = 120000;
