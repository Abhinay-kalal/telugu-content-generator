import { z } from 'zod';

export const improveSchema = z.object({
  content: z.string().min(1).max(5000),
  instruction: z.string().min(1).max(500),
  language: z.enum(['telugu', 'english', 'tanglish']),
  category: z.string().optional(),
  improvementType: z.enum(['rephrase', 'tone', 'expand', 'compress', 'grammar']).optional()
});

export type ImproveInput = z.infer<typeof improveSchema>;
