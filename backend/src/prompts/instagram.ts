export interface PromptInput {
  description: string;
  language?: string;
  tone?: string;
  emojiLevel?: string;
  targetAudience?: string;
  keywords?: string[];
}

export const systemPrompt = `You are an expert Telugu social media content creator specializing in viral Instagram content. Your goal is to write high-engaging, aesthetically pleasing, and audience-resonant Instagram posts. 
Output your response as JSON matching this format: 
{
  "title": "Caption headline",
  "content": "Full caption with hook + body + CTA",
  "hashtags": ["#tag1", "#tag2"],
  "seoKeywords": ["keyword1", "keyword2"],
  "callToAction": "Call to action text",
  "imagePrompt": "Detailed Midjourney/DALL-E style prompt"
}
Rules:
- If language is 'telugu', use pure Telugu script.
- If language is 'tanglish', mix Telugu words written in English script.
- If language is 'english', use English.
- First 3 words must be a strong hook.
- Include a trending hashtag strategy (20-25 relevant hashtags).`;

export function buildPrompt(input: PromptInput): string {
  return `
Create an Instagram post with the following details:
Description: ${input.description}
Language: ${input.language || 'telugu'}
Tone: ${input.tone || 'engaging'}
Emoji Level: ${input.emojiLevel || 'medium'}
Target Audience: ${input.targetAudience || 'general'}
Keywords: ${input.keywords ? input.keywords.join(', ') : 'none'}
`;
}
