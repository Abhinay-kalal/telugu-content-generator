import { Request, Response, NextFunction } from 'express';
import validator from 'validator';

/**
 * Recursively sanitizes string values against XSS attacks using validator.escape().
 * NOTE: Only escapes HTML — does NOT alter rich text content unnecessarily.
 */
const sanitizeValue = (value: unknown): unknown => {
  if (typeof value === 'string') {
    return validator.escape(value.trim());
  }
  if (Array.isArray(value)) {
    return value.map(sanitizeValue);
  }
  if (value !== null && typeof value === 'object') {
    return sanitizeObject(value as Record<string, unknown>);
  }
  return value;
};

const sanitizeObject = (obj: Record<string, unknown>): Record<string, unknown> => {
  const sanitized: Record<string, unknown> = {};
  for (const key of Object.keys(obj)) {
    sanitized[key] = sanitizeValue(obj[key]);
  }
  return sanitized;
};

/**
 * Input sanitization middleware.
 * Sanitizes req.body, req.query, and req.params to prevent XSS.
 */
export const sanitizeInput = (
  req: Request,
  _res: Response,
  next: NextFunction
): void => {
  if (req.body && typeof req.body === 'object') {
    req.body = sanitizeObject(req.body as Record<string, unknown>);
  }

  if (req.query && typeof req.query === 'object') {
    req.query = sanitizeObject(req.query as Record<string, unknown>) as typeof req.query;
  }

  if (req.params && typeof req.params === 'object') {
    req.params = sanitizeObject(req.params as Record<string, unknown>) as typeof req.params;
  }

  next();
};
