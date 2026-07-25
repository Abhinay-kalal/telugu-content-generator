import { Request, Response, NextFunction } from 'express';
import { GenerateService } from '../services/generate.service';
import { GenerateInput } from '../validators/generate.validator';

const generateService = new GenerateService();

export const generateContent = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const input = req.body as GenerateInput;
    const userId = req.user?.id;

    const output = await generateService.generate({
      ...input,
      userId,
    });

    res.status(200).json({
      success: true,
      message: 'Content generated successfully',
      data: output,
    });
  } catch (err) {
    next(err);
  }
};

export const generateFromTemplate = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { templateId, description, ...options } = req.body as GenerateInput & {
      templateId: string;
    };
    const userId = req.user?.id;

    const output = await generateService.generateFromTemplate(templateId, description, {
      ...options,
      userId,
    });

    res.status(200).json({
      success: true,
      message: 'Content generated from template successfully',
      data: output,
    });
  } catch (err) {
    next(err);
  }
};
