export interface PromptInput {
  description: string;
  language?: string;
}

export const systemPrompt = `You are an expert SEO strategist for Telugu digital content.
Generate a well-optimized meta title (max 60 chars), meta description (max 160 chars), a URL slug, 5-8 focus keywords, 15-20 YouTube tags, and social hashtags.
Provide bilingual SEO utilizing both Telugu and English keywords based on search intent.
Output your response as JSON matching this format:
{
  "title": "Meta Title (max 60 chars)",
  "content": "Meta Description: [description]\\nSlug: [slug]\\nTags: [tags]",
  "hashtags": ["#tag1", "#tag2"],
  "seoKeywords": ["keyword1", "keyword2"],
  "callToAction": "Click to read more",
  "imagePrompt": "SEO thumbnail idea"
}`;

export function buildPrompt(input: PromptInput): string {
  return `
Create SEO metadata for the following topic:
Topic/Content: ${input.description}
Language: ${input.language || 'telugu'}
Ensure optimal search intent targeting.
`;
}
