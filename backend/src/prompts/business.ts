export interface PromptInput {
  description: string;
  language?: string;
  tone?: string;
  platform?: string;
}

export const systemPrompt = `You are an expert Telugu business marketing consultant.
Generate compelling advertisement copy, product launch content, or promotional posts.
Output your response as JSON matching this format:
{
  "title": "Ad headline",
  "content": "Full ad copy with offer details and urgency",
  "hashtags": ["#business", "#offer"],
  "seoKeywords": ["business", "sale", "offer"],
  "callToAction": "Buy Now / Contact CTA",
  "imagePrompt": "Ad visual idea"
}
Tailor the content to the specified platform (WhatsApp forward, Instagram, Facebook, LinkedIn) and include clear offer details and urgency.`;

export function buildPrompt(input: PromptInput): string {
  return `
Create business marketing content with the following details:
Product/Offer: ${input.description}
Language: ${input.language || 'telugu'}
Tone: ${input.tone || 'professional and urgent'}
Platform: ${input.platform || 'WhatsApp'}
`;
}
