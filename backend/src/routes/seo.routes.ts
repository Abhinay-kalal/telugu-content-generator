import { Router } from 'express';
import { generateSEO, generateKeywords } from '../controllers/seo.controller';
import { validate } from '../middlewares/validate.middleware';
import { seoSchema } from '../validators/seo.validator';
import { aiLimiter } from '../config/rateLimit.config';

const router = Router();

// POST /api/seo
router.post('/', aiLimiter, validate(seoSchema), generateSEO);

// POST /api/seo/keywords
router.post('/keywords', aiLimiter, generateKeywords);

export default router;
