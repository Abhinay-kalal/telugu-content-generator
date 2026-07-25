import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';

interface JWTPayload {
  id: string;
  email: string;
  iat?: number;
  exp?: number;
}

// Extend Express Request type
declare global {
  namespace Express {
    interface Request {
      user?: JWTPayload;
    }
  }
}

/**
 * JWT authentication middleware.
 * Verifies Bearer token from Authorization header.
 * Sets req.user on success.
 * For MVP, this is optional — routes can choose whether to require it.
 */
export const authenticate = (
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  const authHeader = req.headers.authorization;

  if (!authHeader?.startsWith('Bearer ')) {
    res.status(401).json({
      success: false,
      message: 'Authentication required. Provide a Bearer token.',
      error: { code: 'UNAUTHORIZED' },
    });
    return;
  }

  const token = authHeader.split(' ')[1];
  const secret = process.env['JWT_SECRET'] ?? 'default_secret';

  try {
    const payload = jwt.verify(token, secret) as JWTPayload;
    req.user = payload;
    next();
  } catch {
    res.status(401).json({
      success: false,
      message: 'Invalid or expired token.',
      error: { code: 'INVALID_TOKEN' },
    });
  }
};

/**
 * Optional authentication — attaches user if token present, but doesn't block if missing.
 * Use this for routes that work for both authenticated and anonymous users.
 */
export const optionalAuthenticate = (
  req: Request,
  _res: Response,
  next: NextFunction
): void => {
  const authHeader = req.headers.authorization;

  if (!authHeader?.startsWith('Bearer ')) {
    next();
    return;
  }

  const token = authHeader.split(' ')[1];
  const secret = process.env['JWT_SECRET'] ?? 'default_secret';

  try {
    const payload = jwt.verify(token, secret) as JWTPayload;
    req.user = payload;
  } catch {
    // silently ignore invalid token for optional auth
  }

  next();
};
