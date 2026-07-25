import { CorsOptions } from 'cors';
import { FRONTEND_URL } from './env.config';

export const corsOptions: CorsOptions = {
  origin: (origin, callback) => {
    const allowedOrigins = [FRONTEND_URL, 'http://localhost:5173', 'http://localhost:3000'];
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  },
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'X-Request-ID'],
  credentials: true,
};
