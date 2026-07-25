import { CorsOptions } from 'cors';
import { FRONTEND_URL } from './env.config';

export const corsOptions: CorsOptions = {
  origin: (origin, callback) => {
    // Allow requests with no origin (mobile apps, curl, Postman)
    if (!origin) return callback(null, true);

    const allowedOrigins = [
      FRONTEND_URL,
      'http://localhost:5173',
      'http://localhost:3000',
    ];

    // Allow any Vercel deployment URL (*.vercel.app) and preview URLs
    const isVercelUrl =
      origin.endsWith('.vercel.app') ||
      origin.includes('vercel.app');

    if (allowedOrigins.includes(origin) || isVercelUrl) {
      callback(null, true);
    } else {
      callback(new Error(`CORS: Origin '${origin}' not allowed`));
    }
  },
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'X-Request-ID'],
  credentials: true,
};
