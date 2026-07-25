import { createApp } from '../backend/src/app';
import type { VercelRequest, VercelResponse } from '@vercel/node';
import type { Application } from 'express';

// Create Express app once (reused across warm invocations)
const app: Application = createApp();

// Vercel serverless handler — wraps Express as a serverless function
export default function handler(req: VercelRequest, res: VercelResponse) {
  return app(req as any, res as any);
}
