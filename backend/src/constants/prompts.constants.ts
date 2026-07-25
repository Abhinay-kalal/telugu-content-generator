import { Language, Tone, LengthOption, EmojiLevelOption } from '../types/copilot.types';

export const LANGUAGE_PREFIXES: Record<Language, string> = {
  telugu: 'You must generate the response entirely in Telugu script (తెలుగు).',
  english: 'You must generate the response entirely in English.',
  tanglish: 'You must generate the response in Tanglish (Telugu mixed with English words, written in English alphabet).',
};

export const TONE_INSTRUCTIONS: Record<Tone, string> = {
  professional: 'Maintain a highly professional, respectful, and formal tone.',
  friendly: 'Keep it casual, friendly, warm, and relatable.',
  casual: 'Keep it casual, friendly, and relatable.',
  humorous: 'Make it humorous, witty, and entertaining.',
  witty: 'Make it humorous, witty, and entertaining.',
  emotional: 'Use emotional, heartfelt, and touching language.',
  persuasive: 'Make it highly persuasive, compelling, and action-oriented.',
  educational: 'Keep it informative, educational, and easy to understand.',
  inspirational: 'Use uplifting, inspirational, and motivating language.',
  enthusiastic: 'Use enthusiastic, energetic, and exciting language.',
};

export const LENGTH_INSTRUCTIONS: Record<LengthOption, string> = {
  short: 'Keep the output short and concise (under 50 words).',
  medium: 'Keep the output medium length (50-150 words).',
  detailed: 'Make the output detailed and long (over 150 words).',
  long: 'Make the output detailed and long (over 150 words).',
};

export const EMOJI_INSTRUCTIONS: Record<EmojiLevelOption, string> = {
  none: 'Do NOT use any emojis in the content.',
  low: 'Use 1-2 relevant emojis sparingly.',
  few: 'Use a few relevant emojis sparingly.',
  moderate: 'Use 3-5 engaging emojis.',
  high: 'Use plenty of engaging and vibrant emojis throughout the text.',
  many: 'Use plenty of engaging and vibrant emojis throughout the text.',
};

export const OUTPUT_FORMAT_INSTRUCTION = `
You MUST return your response as a strictly valid JSON object matching this schema exactly:
{
  "title": "A catchy title (optional)",
  "content": "The main generated text content",
  "hashtags": ["list", "of", "hashtags"],
  "seoKeywords": ["list", "of", "keywords"],
  "callToAction": "A compelling call to action string",
  "imagePrompt": "A description of an image that would go well with this content"
}
Ensure there is no markdown wrapping the JSON (no \`\`\`json block). Just return the raw JSON string.
`;
