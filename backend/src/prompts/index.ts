import * as instagram from './instagram';
import * as youtube from './youtube';
import * as teacher from './teacher';
import * as business from './business';
import * as festival from './festival';
import * as seo from './seo';
import * as linkedin from './linkedin';
import * as speech from './speech';

type Category =
  | 'instagram'
  | 'youtube'
  | 'linkedin'
  | 'teacher'
  | 'business'
  | 'festival'
  | 'speech'
  | 'blog'
  | 'email'
  | 'whatsapp'
  | 'seo';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type PromptModule = { systemPrompt: string; buildPrompt: (input: any) => string };

// Map all categories to prompt modules
// blog/email/whatsapp fall back to instagram (social content)
const prompts: Record<string, PromptModule> = {
  instagram,
  youtube,
  teacher,
  business,
  festival,
  seo,
  linkedin,
  speech,
  blog: instagram,     // blog uses instagram-style content structure
  email: business,    // email uses business content structure
  whatsapp: business, // whatsapp uses business promo structure
};

export function getPromptForCategory(category: string): PromptModule {
  const module = prompts[category] ?? prompts['instagram'];
  return module;
}

export function buildFullPrompt(
  category: string,
  input: Record<string, unknown>,
  language: string,
  tone: string,
  length: string,
  emojiLevel: string
): { system: string; user: string } {
  const promptModule = getPromptForCategory(category);

  const mergedInput = {
    ...input,
    language,
    tone,
    length,
    emojiLevel,
    category,
  };

  const userPrompt = promptModule.buildPrompt(mergedInput);

  return {
    system: promptModule.systemPrompt,
    user: `${userPrompt}

OUTPUT INSTRUCTIONS:
- Language: ${language} (${language === 'telugu' ? 'Use pure Telugu script తెలుగు' : language === 'tanglish' ? 'Mix Telugu words written in English script (Tanglish)' : 'Use English'})
- Tone: ${tone}
- Length: ${length} (${length === 'short' ? '~100-150 words' : length === 'medium' ? '~200-350 words' : '~400-700 words'})
- Emoji level: ${emojiLevel} (${emojiLevel === 'none' ? 'No emojis' : emojiLevel === 'low' ? '1-2 emojis only' : emojiLevel === 'moderate' ? '3-5 emojis' : '6+ emojis, very expressive'})

Return a JSON object ONLY (no markdown wrapper) with these exact keys:
{
  "title": "...",
  "content": "...",
  "hashtags": ["...", "..."],
  "seoKeywords": ["...", "..."],
  "callToAction": "...",
  "imagePrompt": "..."
}`,
  };
}
