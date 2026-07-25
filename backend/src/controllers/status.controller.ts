import { Request, Response, NextFunction } from 'express';
import { HealthService } from '../services/health.service';
import { AnalyticsService } from '../services/analytics.service';

const healthService = new HealthService();
const analyticsService = new AnalyticsService();

export const getStatus = async (
  _req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const health = await healthService.checkAll();
    const stats = await analyticsService.getDashboardStats();

    const statusCode = health.status === 'operational' ? 200 : 206;

    res.status(statusCode).json({
      success: true,
      message: 'API Status',
      data: {
        server: {
          status: 'online',
          version: '1.0.0',
          environment: process.env['NODE_ENV'] ?? 'development',
          uptime: Math.floor(process.uptime()),
          timestamp: new Date().toISOString(),
        },
        services: health,
        analytics: stats,
      },
    });
  } catch (err) {
    next(err);
  }
};
