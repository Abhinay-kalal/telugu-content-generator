import { z } from 'zod';

export const translateSchema = z.object({
  text: z.string().min(1).max(5000),
  targetLanguage: z.enum(['telugu', 'english', 'tanglish']),
  sourceLanguage: z.string().optional()
});

export type TranslateInput = z.infer<typeof translateSchema>;
