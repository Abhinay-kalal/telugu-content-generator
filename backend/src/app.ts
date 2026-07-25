import express, { Application } from 'express';
import helmet from 'helmet';
import cors from 'cors';
import compression from 'compression';
import morgan from 'morgan';
import dotenv from 'dotenv';

// Load env first
dotenv.config();

import { corsOptions } from './config/cors.config';
import { generalLimiter } from './config/rateLimit.config';
import { sanitizeInput } from './middlewares/sanitize.middleware';
import { errorHandler, notFoundHandler } from './middlewares/errorHandler.middleware';
import { logger, stream } from './utils/logger.util';
import apiRoutes from './routes/index';

export const createApp = (): Application => {
  const app = express();

  // ─── Security Middlewares ────────────────────────────────────
  app.use(
    helmet({
      contentSecurityPolicy: {
        directives: {
          defaultSrc: ["'self'"],
          styleSrc: ["'self'", "'unsafe-inline'"],
          scriptSrc: ["'self'"],
        },
      },
      crossOriginResourcePolicy: { policy: 'cross-origin' },
    })
  );
  app.use(cors(corsOptions));

  // ─── Performance Middlewares ─────────────────────────────────
  app.use(compression());

  // ─── Request Parsing ─────────────────────────────────────────
  app.use(express.json({ limit: '10mb' }));
  app.use(express.urlencoded({ extended: true, limit: '10mb' }));

  // ─── Logging ─────────────────────────────────────────────────
  app.use(
    morgan(process.env['NODE_ENV'] === 'production' ? 'combined' : 'dev', {
      stream,
      skip: (_req, res) => res.statusCode < 400 && process.env['NODE_ENV'] === 'production',
    })
  );

  // ─── Rate Limiting ────────────────────────────────────────────
  app.use(generalLimiter);

  // ─── Input Sanitization ───────────────────────────────────────
  app.use(sanitizeInput);

  // ─── Request ID ───────────────────────────────────────────────
  app.use((req, _res, next) => {
    req.headers['x-request-id'] =
      req.headers['x-request-id'] ??
      `req_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
    next();
  });

  // ─── Health Ping (lightweight, no middleware overhead) ────────
  app.get('/ping', (_req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
  });

  // ─── API Routes ───────────────────────────────────────────────
  app.use('/api', apiRoutes);

  // ─── 404 Handler ─────────────────────────────────────────────
  app.use(notFoundHandler);

  // ─── Global Error Handler ─────────────────────────────────────
  app.use(errorHandler);

  logger.info('Express application initialized');

  return app;
};
