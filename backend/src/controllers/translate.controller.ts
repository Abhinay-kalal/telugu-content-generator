import { Request, Response, NextFunction } from 'express';
import { TranslateService } from '../services/translate.service';

const translateService = new TranslateService();

export const translateContent = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { text, targetLanguage, sourceLanguage } = req.body as {
      text: string;
      targetLanguage: string;
      sourceLanguage?: string;
    };

    const result = await translateService.translate(text, targetLanguage, sourceLanguage);

    res.status(200).json({
      success: true,
      message: 'Content translated successfully',
      data: result,
    });
  } catch (err) {
    next(err);
  }
};

export const detectLanguage = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { text } = req.body as { text: string };
    const result = await translateService.autoDetect(text);

    res.status(200).json({
      success: true,
      message: 'Language detected',
      data: result,
    });
  } catch (err) {
    next(err);
  }
};
