import { Request, Response, NextFunction } from 'express';
import { SavedRepository } from '../repositories/saved.repository';
import { SaveInput } from '../validators/save.validator';

const savedRepo = new SavedRepository();

export const getSaved = async (
  _req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const items = await savedRepo.findAll();
    res.status(200).json({
      success: true,
      message: 'Saved content retrieved successfully',
      data: items,
    });
  } catch (err) {
    next(err);
  }
};

export const saveContent = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const input = req.body as SaveInput;
    const userId = req.user?.id;

    const saved = await savedRepo.create({
      ...input,
      user_id: userId,
      tags: input.tags ?? [],
    });

    res.status(201).json({
      success: true,
      message: 'Content saved successfully',
      data: saved,
    });
  } catch (err) {
    next(err);
  }
};

export const deleteSaved = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const id = req.params['id'] as string;
    const deleted = await savedRepo.delete(id);

    if (!deleted) {
      res.status(404).json({
        success: false,
        message: 'Saved item not found',
        error: { code: 'NOT_FOUND' },
      });
      return;
    }

    res.status(200).json({
      success: true,
      message: 'Saved item deleted',
      data: { id },
    });
  } catch (err) {
    next(err);
  }
};
