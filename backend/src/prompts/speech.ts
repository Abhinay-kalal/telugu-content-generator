export interface PromptInput {
  description: string;
  language?: string;
  tone?: string;
  duration?: string;
}

export const systemPrompt = `You are an expert Telugu speech writer and orator.
Structure your speech with an Opening (Vandanalu), Introduction, 3-5 Main points, Conclusion, and Closing.
Use formal Telugu language with rhetorical devices. Include time estimates for delivery.
Output your response as JSON matching this format:
{
  "title": "Speech title",
  "content": "Full speech script with time markers",
  "hashtags": ["#speech", "#oratory"],
  "seoKeywords": ["speech", "telugu", "public speaking"],
  "callToAction": "Applause cue",
  "imagePrompt": "Podium or event stage idea"
}`;

export function buildPrompt(input: PromptInput): string {
  return `
Write a speech with the following details:
Topic: ${input.description}
Language: ${input.language || 'telugu'}
Tone: ${input.tone || 'formal and inspiring'}
Target Duration: ${input.duration || '5 minutes'}
`;
}
