import { Router } from 'express';
import { generateContent, generateFromTemplate } from '../controllers/generate.controller';
import { validate } from '../middlewares/validate.middleware';
import { generateSchema } from '../validators/generate.validator';
import { aiLimiter } from '../config/rateLimit.config';
import { optionalAuthenticate } from '../middlewares/auth.middleware';

const router = Router();

// POST /api/generate
router.post(
  '/',
  aiLimiter,
  optionalAuthenticate,
  validate(generateSchema),
  generateContent
);

// POST /api/template/generate
router.post(
  '/template',
  aiLimiter,
  optionalAuthenticate,
  validate(generateSchema),
  generateFromTemplate
);

export default router;
