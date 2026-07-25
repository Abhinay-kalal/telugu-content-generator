export type Language = 'telugu' | 'english' | 'tanglish';

export type Category = 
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

export type Tone = 
  | 'professional' 
  | 'friendly'
  | 'casual' 
  | 'humorous' 
  | 'emotional' 
  | 'persuasive' 
  | 'educational' 
  | 'inspirational'
  | 'enthusiastic'
  | 'witty';

export type LengthOption = 'short' | 'medium' | 'detailed' | 'long';
export type EmojiLevelOption = 'none' | 'low' | 'moderate' | 'high' | 'few' | 'many';

export interface GeneratedOutput {
  id?: string;
  title?: string;
  content: string;
  hashtags?: string[];
  seoKeywords?: string[];
  callToAction?: string;
  imagePrompt?: string;
  translation?: string;
  category?: Category;
  platform?: string;
  language?: Language;
  createdAt?: string;
}

export interface TeacherAssistantInput {
  topic: string;
  gradeLevel?: string;
  subject?: string;
  learningObjectives?: string[];
  language?: Language;
}

export interface TeacherAssistantOutput {
  id?: string;
  lessonPlan?: string;
  explanation?: string;
  examples?: string[];
  summary?: string;
  quizQuestions?: string[];
  homework?: string[];
  importantQuestions?: string[];
  createdAt?: string;
}

export interface BusinessAssistantInput {
  productName?: string;
  businessName?: string;
  category?: string;
  offer?: string;
  targetAudience?: string;
  location?: string;
  keyFeatures?: string[];
  platform?: string;
  language?: Language;
}

export interface BusinessAssistantOutput {
  id?: string;
  businessName?: string;
  advertisement?: string;
  instagramCaption?: string;
  facebookPost?: string;
  whatsappPromotion?: string;
  cta?: string;
  hashtags?: string[];
  seoKeywords?: string[];
  imagePrompt?: string;
  createdAt?: string;
}

export interface SEOAssistantInput {
  topic: string;
  primaryKeyword?: string;
  platform?: string;
  language?: Language;
  contentType?: string;
}

export interface SEOAssistantOutput {
  id?: string;
  topic?: string;
  title?: string;
  seoTitle?: string;
  description?: string;
  metaDescription?: string;
  slug?: string;
  keywords?: {
    primary: string[];
    secondary: string[];
    lsi: string[];
  };
  focusKeywords?: string[];
  youtubeTags?: string[];
  hashtags?: string[];
  createdAt?: string;
}

export interface ContentHistory {
  id: string;
  user_id?: string;
  template: string;
  platform?: string;
  language: Language;
  tone?: string;
  prompt: string;
  generated_content: string;
  hashtags?: string[];
  seo_keywords?: string[];
  cta?: string;
  image_prompt?: string;
  ai_provider?: string;
  generation_time_ms?: number;
  created_at: string;
}

export interface SavedContent {
  id: string;
  user_id?: string;
  title: string;
  content: string;
  tags?: string[];
  category?: string;
  language?: string;
  created_at: string;
}

export interface Template {
  id: string;
  title: string;
  category: Category;
  description?: string;
  system_prompt?: string;
  icon_name?: string;
  estimated_time?: string;
  default_platform?: string;
  popular?: boolean;
  created_at?: string;
}

export interface AnalyticsRecord {
  id?: string;
  user_id?: string;
  template?: string;
  generation_time_ms?: number;
  ai_provider?: string;
  tokens_used?: number;
  language?: string;
  success?: boolean;
  created_at?: string;
}
