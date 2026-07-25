import { z } from 'zod';

export const seoSchema = z.object({
  topic: z.string().min(1),
  platform: z.string().optional(),
  language: z.enum(['telugu', 'english', 'tanglish']),
  contentType: z.enum(['blog', 'youtube', 'instagram']).optional()
});

export type SEOInput = z.infer<typeof seoSchema>;
