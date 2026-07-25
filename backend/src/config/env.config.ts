import { z } from 'zod';
import dotenv from 'dotenv';

dotenv.config();

const envSchema = z.object({
  PORT: z.string().default('5000'),
  NODE_ENV: z.enum(['development', 'production', 'test']).default('development'),
  SUPABASE_URL: z.string().min(1, 'Supabase URL is required'),
  SUPABASE_ANON_KEY: z.string().min(1, 'Supabase Anon Key is required'),
  SUPABASE_SERVICE_ROLE_KEY: z.string().min(1, 'Supabase Service Role Key is required'),
  HUGGINGFACE_API_KEY: z.string().min(1, 'HuggingFace API Key is required'),
  HUGGINGFACE_MODEL: z.string().default('google/gemma-4-31b-it'),
  HUGGINGFACE_BASE_URL: z.string().default('https://api-inference.huggingface.co'),
  QWEN_API_KEY: z.string().min(1, 'Qwen API Key is required'),
  QWEN_BASE_URL: z.string().default('https://dashscope.aliyuncs.com/compatible-mode/v1'),
  QWEN_MODEL: z.string().default('qwen-turbo'),
  GOOGLE_TRANSLATE_API_KEY: z.string().min(1, 'Google Translate API Key is required'),
  JWT_SECRET: z.string().min(1, 'JWT Secret is required'),
  JWT_EXPIRES_IN: z.string().default('7d'),
  FRONTEND_URL: z.string().default('http://localhost:5173'),
});

export type Env = z.infer<typeof envSchema>;

export const validateEnv = (): Env => {
  const parsed = envSchema.safeParse(process.env);
  if (!parsed.success) {
    const missingVars = parsed.error.issues.map(issue => `${issue.path.join('.')}: ${issue.message}`).join('\n');
    throw new Error(`Environment variable validation failed:\n${missingVars}`);
  }
  return parsed.data;
};

export const env = validateEnv();

export const {
  PORT,
  NODE_ENV,
  SUPABASE_URL,
  SUPABASE_ANON_KEY,
  SUPABASE_SERVICE_ROLE_KEY,
  HUGGINGFACE_API_KEY,
  HUGGINGFACE_MODEL,
  HUGGINGFACE_BASE_URL,
  QWEN_API_KEY,
  QWEN_BASE_URL,
  QWEN_MODEL,
  GOOGLE_TRANSLATE_API_KEY,
  JWT_SECRET,
  JWT_EXPIRES_IN,
  FRONTEND_URL,
} = env;
