import { Request, Response, NextFunction } from 'express';
import { TemplatesRepository } from '../repositories/templates.repository';

const templatesRepo = new TemplatesRepository();

export const getTemplates = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { category } = req.query as { category?: string };

    const templates = category
      ? await templatesRepo.findByCategory(category)
      : await templatesRepo.findAll();

    res.status(200).json({
      success: true,
      message: 'Templates retrieved successfully',
      data: templates,
    });
  } catch (err) {
    next(err);
  }
};

export const getTemplateById = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const id = req.params['id'] as string;
    const template = await templatesRepo.findById(id);

    if (!template) {
      res.status(404).json({
        success: false,
        message: 'Template not found',
        error: { code: 'NOT_FOUND' },
      });
      return;
    }

    res.status(200).json({
      success: true,
      message: 'Template retrieved',
      data: template,
    });
  } catch (err) {
    next(err);
  }
};
