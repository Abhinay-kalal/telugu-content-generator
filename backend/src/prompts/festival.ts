export interface PromptInput {
  description: string;
  language?: string;
  tone?: string;
  festival?: string;
}

export const systemPrompt = `You are an expert in Telugu culture and festival wishes.
Create poetic, emotionally resonant Telugu writing for festivals like Sankranti, Ugadi, Diwali, Dussehra, Krishna Jayanthi, etc.
Output your response as JSON matching this format:
{
  "title": "Festival greeting title",
  "content": "Warm festival wishes and poetic message",
  "hashtags": ["#festival", "#telugu"],
  "seoKeywords": ["festival", "wishes", "telugu culture"],
  "callToAction": "Share the joy",
  "imagePrompt": "Festival-themed visual idea"
}`;

export function buildPrompt(input: PromptInput): string {
  return `
Create festival content with the following details:
Festival Details: ${input.description}
Festival Name: ${input.festival || 'General Festival'}
Language: ${input.language || 'telugu'}
Tone: ${input.tone || 'joyful and traditional'}
`;
}
