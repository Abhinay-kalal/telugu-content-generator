import { Router } from 'express';
import { translateContent, detectLanguage } from '../controllers/translate.controller';
import { validate } from '../middlewares/validate.middleware';
import { translateSchema } from '../validators/translate.validator';
import { translateLimiter } from '../config/rateLimit.config';

const router = Router();

// POST /api/translate
router.post('/', translateLimiter, validate(translateSchema), translateContent);

// POST /api/translate/detect
router.post('/detect', translateLimiter, detectLanguage);

export default router;
