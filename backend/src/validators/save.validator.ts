import { z } from 'zod';

export const saveSchema = z.object({
  title: z.string().min(1),
  content: z.string().min(1),
  tags: z.array(z.string()).optional(),
  category: z.string().optional(),
  language: z.string().optional()
});

export type SaveInput = z.infer<typeof saveSchema>;
