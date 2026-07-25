import { Request, Response, NextFunction } from 'express';
import { HistoryRepository } from '../repositories/history.repository';

const historyRepo = new HistoryRepository();

export const getHistory = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const {
      template,
      language,
      platform,
      startDate,
      endDate,
      page = '1',
      limit = '20',
    } = req.query as Record<string, string>;

    const items = await historyRepo.findAll({
      template,
      language,
      platform,
      startDate,
      endDate,
      page: parseInt(page, 10),
      limit: parseInt(limit, 10),
    });

    res.status(200).json({
      success: true,
      message: 'History retrieved successfully',
      data: items,
    });
  } catch (err) {
    next(err);
  }
};

export const deleteHistoryItem = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const id = req.params['id'] as string;
    const deleted = await historyRepo.delete(id);

    if (!deleted) {
      res.status(404).json({
        success: false,
        message: 'History item not found',
        error: { code: 'NOT_FOUND' },
      });
      return;
    }

    res.status(200).json({
      success: true,
      message: 'History item deleted successfully',
      data: { id },
    });
  } catch (err) {
    next(err);
  }
};

export const clearAllHistory = async (
  _req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    await historyRepo.deleteAll();
    res.status(200).json({
      success: true,
      message: 'All history cleared successfully',
      data: null,
    });
  } catch (err) {
    next(err);
  }
};
