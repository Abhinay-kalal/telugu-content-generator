import { z } from 'zod';

export const generateSchema = z.object({
  category: z.enum(['instagram','youtube','linkedin','teacher','business','festival','speech','blog','email','whatsapp']),
  platform: z.string().min(1).max(100),
  language: z.enum(['telugu','english','tanglish']),
  tone: z.enum(['professional','friendly','enthusiastic','persuasive','witty','educational','emotional']),
  length: z.enum(['short','medium','detailed']),
  emojiLevel: z.enum(['none','low','moderate','high']),
  description: z.string().min(10, 'Description must be at least 10 characters').max(1000, 'Description too long'),
  targetAudience: z.string().max(200).optional(),
  businessName: z.string().max(200).optional(),
  location: z.string().max(200).optional(),
  keywords: z.string().max(500).optional(),
  templateId: z.string().uuid().optional(),
});

export type GenerateInput = z.infer<typeof generateSchema>;
