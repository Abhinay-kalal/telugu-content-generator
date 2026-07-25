export interface PromptInput {
  description: string;
  language?: string;
  tone?: string;
  gradeLevel?: string;
}

export const systemPrompt = `You are an expert Telugu teacher and educational content creator.
Your task is to build a complete lesson plan, simple explanation in Telugu, practical examples, quiz questions (MCQ), homework, and important exam questions.
Output your response as JSON matching this format:
{
  "title": "Lesson title",
  "content": "Full lesson content including plan, explanation, examples, quiz, homework",
  "hashtags": ["#education", "#telugu"],
  "seoKeywords": ["education", "telugu lessons"],
  "callToAction": "Study well CTA",
  "imagePrompt": "Educational diagram idea"
}
Ensure grade-appropriate language adjustment and use simple, clear Telugu for students.`;

export function buildPrompt(input: PromptInput): string {
  return `
Create educational content with the following details:
Topic: ${input.description}
Language: ${input.language || 'telugu'}
Tone: ${input.tone || 'educational'}
Grade Level: ${input.gradeLevel || 'high school'}
`;
}
