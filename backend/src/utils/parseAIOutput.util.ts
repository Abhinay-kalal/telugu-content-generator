import { logger } from './logger.util';

export interface ParsedAIOutput {
  title: string;
  content: string;
  hashtags: string[];
  seoKeywords: string[];
  callToAction: string;
  imagePrompt: string;
}

export function extractJSON(text: string): string | null {
  const jsonRegex = /```(?:json)?\s*([\s\S]*?)\s*```/i;
  const match = text.match(jsonRegex);
  if (match && match[1]) {
    return match[1];
  }
  
  const start = text.indexOf('{');
  const end = text.lastIndexOf('}');
  if (start !== -1 && end !== -1 && end > start) {
    return text.substring(start, end + 1);
  }
  
  return null;
}

export function extractHashtags(text: string): string[] {
  const hashtagRegex = /#[\u0c00-\u0c7fa-zA-Z0-9_]+/g;
  const matches = text.match(hashtagRegex) || [];
  return [...new Set(matches)];
}

export function parseGeneratedContent(raw: string, category: string, language: string): ParsedAIOutput {
  const defaultOutput: ParsedAIOutput = {
    title: '',
    content: raw.trim(),
    hashtags: [],
    seoKeywords: [],
    callToAction: '',
    imagePrompt: ''
  };

  try {
    const jsonStr = extractJSON(raw);
    if (jsonStr) {
      const parsed = JSON.parse(jsonStr);
      return {
        title: parsed.title || '',
        content: parsed.content || raw.trim(),
        hashtags: parsed.hashtags || extractHashtags(parsed.content || raw),
        seoKeywords: parsed.seoKeywords || [],
        callToAction: parsed.callToAction || '',
        imagePrompt: parsed.imagePrompt || ''
      };
    }
  } catch (error) {
    logger.warn(`JSON parsing failed for ${category}, falling back to regex: ${error}`);
  }

  // Fallback extraction
  defaultOutput.hashtags = extractHashtags(raw);
  
  const titleMatch = raw.match(/title:\s*(.*)/i) || raw.match(/#\s*(.*)/);
  if (titleMatch) defaultOutput.title = titleMatch[1].trim();
  
  const ctaMatch = raw.match(/call to action:\s*(.*)/i) || raw.match(/cta:\s*(.*)/i);
  if (ctaMatch) defaultOutput.callToAction = ctaMatch[1].trim();

  const imageMatch = raw.match(/image prompt:\s*(.*)/i);
  if (imageMatch) defaultOutput.imagePrompt = imageMatch[1].trim();

  const seoMatch = raw.match(/seo keywords:\s*(.*)/i);
  if (seoMatch) {
    defaultOutput.seoKeywords = seoMatch[1].split(',').map(k => k.trim());
  }

  return defaultOutput;
}
