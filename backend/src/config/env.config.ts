import { z } from 'zod';
import dotenv from 'dotenv';

dotenv.config();

const envSchema = z.object({
  PORT: z.string().default('5000'),
  NODE_ENV: z.enum(['development', 'production', 'test']).default('development'),

  // Supabase — optional so app still starts without DB (stateless mode)
  SUPABASE_URL: z.string().optional().default(''),
  SUPABASE_ANON_KEY: z.string().optional().default(''),
  SUPABASE_SERVICE_ROLE_KEY: z.string().optional().default(''),

  // AI providers — optional with fallback
  HUGGINGFACE_API_KEY: z.string().optional().default(''),
  HUGGINGFACE_MODEL: z.string().default('google/gemma-4-31b-it'),
  HUGGINGFACE_BASE_URL: z.string().default('https://api-inference.huggingface.co'),

  QWEN_API_KEY: z.string().optional().default(''),
  QWEN_BASE_URL: z.string().default('https://dashscope.aliyuncs.com/compatible-mode/v1'),
  QWEN_MODEL: z.string().default('qwen-turbo'),

  // Google Translate — optional
  GOOGLE_TRANSLATE_API_KEY: z.string().optional().default(''),

  // JWT — optional in stateless mode
  JWT_SECRET: z.string().default('change-me-in-production'),
  JWT_EXPIRES_IN: z.string().default('7d'),

  // CORS
  FRONTEND_URL: z.string().default('http://localhost:5173'),
});

export type Env = z.infer<typeof envSchema>;

export const validateEnv = (): Env => {
  const parsed = envSchema.safeParse(process.env);
  if (!parsed.success) {
    // Log warning but don't crash — individual services will handle missing keys
    console.warn(
      '[ENV] Some environment variables are missing or invalid:\n',
      parsed.error.issues.map(i => `  ${i.path.join('.')}: ${i.message}`).join('\n')
    );
    // Return with defaults by parsing again with coerce
    return envSchema.parse(process.env);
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
