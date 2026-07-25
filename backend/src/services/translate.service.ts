import axios from 'axios';

export class TranslateService {
  private readonly apiUrl = 'https://translation.googleapis.com/language/translate/v2';
  private readonly apiKey: string;

  constructor() {
    this.apiKey = process.env.GOOGLE_TRANSLATE_API_KEY || 'placeholder';
  }

  async translate(text: string, targetLang: string, sourceLang?: string): Promise<{ translatedText: string; detectedLanguage?: string; durationMs: number }> {
    if (this.apiKey === 'placeholder') {
      return { translatedText: `[Translation to ${targetLang}]: ${text}`, durationMs: 0 };
    }

    const start = Date.now();
    try {
      const response = await axios.post(`${this.apiUrl}?key=${this.apiKey}`, {
        q: text,
        target: targetLang,
        source: sourceLang
      });
      const data = response.data.data.translations[0];
      return {
        translatedText: data.translatedText,
        detectedLanguage: data.detectedSourceLanguage,
        durationMs: Date.now() - start
      };
    } catch (error: any) {
      console.error('[TranslateService] API Error:', error.message);
      return { translatedText: text, durationMs: Date.now() - start };
    }
  }

  async autoDetect(text: string): Promise<{ language: string; confidence: number }> {
    if (this.apiKey === 'placeholder') return { language: 'en', confidence: 1 };
    
    try {
      const response = await axios.post(`${this.apiUrl}/detect?key=${this.apiKey}`, { q: text });
      const data = response.data.data.detections[0][0];
      return { language: data.language, confidence: data.confidence || 1 };
    } catch (error) {
      return { language: 'en', confidence: 0 };
    }
  }

  async translateToTelugu(text: string): Promise<string> {
    const result = await this.translate(text, 'te');
    return result.translatedText;
  }

  async translateToEnglish(text: string): Promise<string> {
    const result = await this.translate(text, 'en');
    return result.translatedText;
  }

  async batchTranslate(texts: string[], targetLang: string): Promise<string[]> {
    if (this.apiKey === 'placeholder') {
      return texts.map(t => `[Translation to ${targetLang}]: ${t}`);
    }
    
    try {
      const response = await axios.post(`${this.apiUrl}?key=${this.apiKey}`, {
        q: texts,
        target: targetLang
      });
      return response.data.data.translations.map((t: any) => t.translatedText);
    } catch (error) {
      return texts;
    }
  }
}
