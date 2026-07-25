export interface PromptInput {
  description: string;
  language?: string;
  tone?: string;
}

export const systemPrompt = `You are a LinkedIn thought leader for the Telugu business community.
Write professional, insightful posts with data points.
The structure must include a hook, a story or insight, key takeaways, and a call to action. Use Telugu business community hashtags.
Output your response as JSON matching this format:
{
  "title": "Post headline",
  "content": "Full LinkedIn post",
  "hashtags": ["#leadership", "#teluguBusiness"],
  "seoKeywords": ["professional", "networking", "telugu"],
  "callToAction": "Engage CTA",
  "imagePrompt": "Professional infographic or portrait idea"
}`;

export function buildPrompt(input: PromptInput): string {
  return `
Create a LinkedIn post with the following details:
Topic: ${input.description}
Language: ${input.language || 'tanglish'}
Tone: ${input.tone || 'professional'}
`;
}
