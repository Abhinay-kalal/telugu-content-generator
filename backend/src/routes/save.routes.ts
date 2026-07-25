import { Router } from 'express';
import { saveContent, getSaved, deleteSaved } from '../controllers/saved.controller';
import { validate } from '../middlewares/validate.middleware';
import { saveSchema } from '../validators/save.validator';
import { optionalAuthenticate } from '../middlewares/auth.middleware';

const router = Router();

// POST /api/save
router.post('/', optionalAuthenticate, validate(saveSchema), saveContent);

// GET /api/save
router.get('/', optionalAuthenticate, getSaved);

// DELETE /api/save/:id
router.delete('/:id', optionalAuthenticate, deleteSaved);

export default router;
