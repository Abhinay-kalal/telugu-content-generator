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
  | 'whatsapp';

export type Tone = 
  | 'professional' 
  | 'friendly' 
  | 'enthusiastic' 
  | 'persuasive' 
  | 'witty' 
  | 'educational' 
  | 'emotional';

export type LengthOption = 'short' | 'medium' | 'detailed';
export type EmojiLevelOption = 'none' | 'low' | 'moderate' | 'high';

export interface Template {
  id: string;
  title: string;
  description: string;
  category: Category;
  iconName: string;
  estimatedTime: string;
  defaultPlatform: string;
  isFavorite?: boolean;
  popular?: boolean;
  promptPattern: string;
}

export interface GeneratedOutput {
  id: string;
  title: string;
  content: string;
  hashtags: string[];
  seoKeywords: string[];
  callToAction: string;
  imagePrompt: string;
  translation?: string;
  category: Category;
  platform: string;
  language: Language;
  createdAt: string;
  isSaved?: boolean;
  meta?: Record<string, any>;
}

export interface TeacherAssistantInput {
  subject: string;
  topic: string;
  gradeClass: string;
  language: Language;
}

export interface TeacherAssistantOutput {
  id: string;
  subject: string;
  topic: string;
  gradeClass: string;
  explanation: string;
  examples: string[];
  summary: string;
  quiz: { question: string; options: string[]; answer: string }[];
  homework: string[];
  importantQuestions: string[];
  createdAt: string;
}

export interface BusinessAssistantInput {
  businessName: string;
  category: string;
  offer: string;
  location: string;
  targetAudience: string;
  platform: string;
  language: Language;
}

export interface BusinessAssistantOutput {
  id: string;
  businessName: string;
  advertisement: string;
  instagramCaption: string;
  facebookPost: string;
  whatsappPromotion: string;
  cta: string;
  hashtags: string[];
  seoKeywords: string[];
  imagePrompt: string;
  createdAt: string;
}

export interface SEOAssistantInput {
  topic: string;
  platform: string;
  language: Language;
}

export interface SEOAssistantOutput {
  id: string;
  topic: string;
  seoTitle: string;
  metaDescription: string;
  slug: string;
  focusKeywords: string[];
  youtubeTags: string[];
  hashtags: string[];
  createdAt: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  time: string;
  read: boolean;
  type: 'generation' | 'system' | 'saved';
}

export interface SystemStatus {
  apiStatus: 'operational' | 'degraded' | 'maintenance';
  supabaseStatus: 'connected' | 'reconnecting' | 'disconnected';
  googleTranslateStatus: 'operational' | 'degraded';
  huggingFaceStatus: 'operational' | 'busy';
  qwenStatus: 'online' | 'standby';
  version: string;
  latencyMs: number;
}
