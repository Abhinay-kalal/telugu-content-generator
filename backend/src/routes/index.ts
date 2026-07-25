import { Router } from 'express';
import generateRoutes from './generate.routes';
import translateRoutes from './translate.routes';
import seoRoutes from './seo.routes';
import improveRoutes from './improve.routes';
import saveRoutes from './save.routes';
import historyRoutes from './history.routes';
import templatesRoutes from './templates.routes';
import statusRoutes from './status.routes';

const router = Router();

// ─── Core AI Routes ────────────────────────────────────────────
router.use('/generate', generateRoutes);
router.use('/template', generateRoutes);   // /api/template/generate
router.use('/translate', translateRoutes);
router.use('/improve', improveRoutes);
router.use('/seo', seoRoutes);

// ─── Data Routes ───────────────────────────────────────────────
router.use('/save', saveRoutes);
router.use('/history', historyRoutes);
router.use('/templates', templatesRoutes);

// ─── System Routes ─────────────────────────────────────────────
router.use('/status', statusRoutes);

export default router;
