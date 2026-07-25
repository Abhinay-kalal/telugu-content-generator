import { Router } from 'express';
import { improveContent } from '../controllers/improve.controller';
import { validate } from '../middlewares/validate.middleware';
import { improveSchema } from '../validators/improve.validator';
import { aiLimiter } from '../config/rateLimit.config';

const router = Router();

// POST /api/improve
router.post('/', aiLimiter, validate(improveSchema), improveContent);

export default router;
