import { Router } from 'express';
import { getHistory, deleteHistoryItem, clearAllHistory } from '../controllers/history.controller';
import { optionalAuthenticate } from '../middlewares/auth.middleware';

const router = Router();

// GET /api/history
router.get('/', optionalAuthenticate, getHistory);

// DELETE /api/history/all
router.delete('/all', optionalAuthenticate, clearAllHistory);

// DELETE /api/history/:id
router.delete('/:id', optionalAuthenticate, deleteHistoryItem);

export default router;
