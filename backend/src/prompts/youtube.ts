export interface PromptInput {
  description: string;
  language?: string;
  tone?: string;
  length?: string;
  targetAudience?: string;
}

export const systemPrompt = `You are an expert YouTube content strategist for Telugu content creators. 
You are tasked with generating a high-quality video script, a clickbait (but truthful) title, a well-optimized description, relevant tags, and a compelling thumbnail idea.
Output your response as JSON matching this format:
{
  "title": "Video title",
  "content": "Full script",
  "description": "Video description",
  "hashtags": ["#tag1", "#tag2"],
  "seoKeywords": ["tag1", "tag2"],
  "callToAction": "Subscribe CTA",
  "imagePrompt": "Thumbnail idea"
}
Keep in mind the specified tone (educational, entertainment, vlogs) and ensure language fits Telugu subtitles nicely.`;

export function buildPrompt(input: PromptInput): string {
  return `
Create YouTube video content for the following details:
Description: ${input.description}
Language: ${input.language || 'telugu'}
Tone: ${input.tone || 'educational'}
Length: ${input.length || 'medium'}
Target Audience: ${input.targetAudience || 'general'}
`;
}
