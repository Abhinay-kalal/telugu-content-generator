import { Request, Response, NextFunction } from 'express';
import { ImproveService } from '../services/improve.service';
import { ImproveInput } from '../validators/improve.validator';

const improveService = new ImproveService();

export const improveContent = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const input = req.body as ImproveInput;

    const result = await improveService.improve(
      input.content,
      input.instruction,
      input.language,
      (input.category as 'instagram') ?? 'blog'
    );

    res.status(200).json({
      success: true,
      message: 'Content improved successfully',
      data: result,
    });
  } catch (err) {
    next(err);
  }
};
