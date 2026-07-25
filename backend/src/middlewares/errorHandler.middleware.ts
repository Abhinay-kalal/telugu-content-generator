import { Request, Response, NextFunction } from 'express';
import { ZodError } from 'zod';
import { logger } from '../utils/logger.util';

// ─────────────────────────────────────────────────────────────
// AppError class (inline for middleware self-containment)
// ─────────────────────────────────────────────────────────────
export interface AppErrorLike extends Error {
  statusCode?: number;
  code?: string;
  isOperational?: boolean;
}

interface ErrorResponse {
  success: false;
  message: string;
  error: {
    code: string;
    details?: unknown;
  };
}

// ─────────────────────────────────────────────────────────────
// Global Error Handler Middleware
// ─────────────────────────────────────────────────────────────
export const errorHandler = (
  err: AppErrorLike | ZodError | Error,
  _req: Request,
  res: Response,
  _next: NextFunction
): void => {
  // 1. Zod validation errors
  if (err instanceof ZodError) {
    const fieldErrors = err.errors.map((e) => ({
      field: e.path.join('.'),
      message: e.message,
    }));

    logger.warn('Validation error', { errors: fieldErrors });

    const response: ErrorResponse = {
      success: false,
      message: 'Validation failed. Please check your input.',
      error: {
        code: 'VALIDATION_ERROR',
        details: fieldErrors,
      },
    };
    res.status(400).json(response);
    return;
  }

  // 2. Known operational errors (AppError)
  const appErr = err as AppErrorLike;
  if (appErr.statusCode && appErr.isOperational !== false) {
    logger.warn(`Operational error [${appErr.code ?? 'APP_ERROR'}]: ${appErr.message}`);

    const response: ErrorResponse = {
      success: false,
      message: appErr.message,
      error: {
        code: appErr.code ?? 'APP_ERROR',
      },
    };
    res.status(appErr.statusCode).json(response);
    return;
  }

  // 3. Supabase errors
  if (
    err.message?.includes('supabase') ||
    err.message?.includes('PostgreSQL') ||
    (err as unknown as Record<string, unknown>)['details']
  ) {
    logger.error('Supabase/Database error', { message: err.message });

    const response: ErrorResponse = {
      success: false,
      message: 'A database error occurred. Please try again.',
      error: {
        code: 'DATABASE_ERROR',
      },
    };
    res.status(503).json(response);
    return;
  }

  // 4. Axios / external API errors
  const axiosErr = err as unknown as Record<string, unknown>;
  if (axiosErr['isAxiosError']) {
    const status = (axiosErr['response'] as Record<string, unknown> | undefined)?.status as
      | number
      | undefined;
    const apiMessage =
      ((axiosErr['response'] as Record<string, unknown> | undefined)?.data as
        | Record<string, unknown>
        | undefined)?.error ?? 'External API error';

    logger.error('External API error', { status, message: err.message });

    const response: ErrorResponse = {
      success: false,
      message: `AI service error: ${String(apiMessage)}`,
      error: {
        code: 'AI_API_ERROR',
        details: { status },
      },
    };
    res.status(503).json(response);
    return;
  }

  // 5. Unknown / unhandled errors
  logger.error('Unhandled error', {
    message: err.message,
    stack: err.stack,
  });

  const response: ErrorResponse = {
    success: false,
    message:
      process.env['NODE_ENV'] === 'production'
        ? 'An unexpected error occurred. Please try again.'
        : err.message,
    error: {
      code: 'INTERNAL_SERVER_ERROR',
      details: process.env['NODE_ENV'] !== 'production' ? err.stack : undefined,
    },
  };
  res.status(500).json(response);
};

// ─────────────────────────────────────────────────────────────
// 404 Not Found Handler
// ─────────────────────────────────────────────────────────────
export const notFoundHandler = (req: Request, res: Response): void => {
  res.status(404).json({
    success: false,
    message: `Route ${req.method} ${req.path} not found.`,
    error: { code: 'NOT_FOUND' },
  });
};
