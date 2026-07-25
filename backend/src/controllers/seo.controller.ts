import { Request, Response, NextFunction } from 'express';
import { SEOService } from '../services/seo.service';
import { SEOAssistantInput } from '../types/copilot.types';

const seoService = new SEOService();

export const generateSEO = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const input = req.body as SEOAssistantInput;
    const result = await seoService.generateSEO({
      ...input,
      language: input.language ?? 'english',
    });

    res.status(200).json({
      success: true,
      message: 'SEO metadata generated successfully',
      data: result,
    });
  } catch (err) {
    next(err);
  }
};

export const generateKeywords = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { topic, language } = req.body as { topic: string; language: 'telugu' | 'english' | 'tanglish' };
    const result = await seoService.generateKeywords(topic, language);

    res.status(200).json({
      success: true,
      message: 'Keywords generated successfully',
      data: result,
    });
  } catch (err) {
    next(err);
  }
};
