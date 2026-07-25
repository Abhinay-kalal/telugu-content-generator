import { createApp } from './app';
import { logger } from './utils/logger.util';
import { testSupabaseConnection } from './config/supabase.config';
import { TemplatesRepository } from './repositories/templates.repository';

const PORT = parseInt(process.env['PORT'] ?? '5000', 10);

const bootstrap = async (): Promise<void> => {
  try {
    // ─── 1. Create Express App ─────────────────────────────────
    const app = createApp();

    // ─── 2. Test Supabase Connection ───────────────────────────
    logger.info('Checking Supabase connection...');
    const dbStatus = await testSupabaseConnection();
    if (dbStatus.connected) {
      logger.info(`✓ Supabase connected (${dbStatus.latencyMs}ms)`);

      // Seed default templates if DB is available
      try {
        const templatesRepo = new TemplatesRepository();
        await templatesRepo.seedDefaultTemplates();
        logger.info('✓ Templates seeded / verified');
      } catch (seedErr) {
        logger.warn('Templates seeding skipped:', { error: seedErr });
      }
    } else {
      logger.warn(
        '⚠ Supabase not connected — running in stateless mode (add SUPABASE_URL to .env)',
        { error: dbStatus.error }
      );
    }

    // ─── 3. Start HTTP Server ─────────────────────────────────
    const HOST = '0.0.0.0';
    const server = app.listen(PORT, HOST, () => {
      logger.info('═══════════════════════════════════════════════');
      logger.info(`🚀 Telugu AI Copilot Backend running`);
      logger.info(`   Host     : ${HOST}`);
      logger.info(`   Port     : ${PORT}`);
      logger.info(`   Env      : ${process.env['NODE_ENV'] ?? 'development'}`);
      logger.info(`   API      : http://localhost:${PORT}/api`);
      logger.info(`   Health   : http://localhost:${PORT}/api/status`);
      logger.info(`   AI Model : ${process.env['HUGGINGFACE_MODEL'] ?? 'google/gemma-4-31b-it'}`);
      logger.info('═══════════════════════════════════════════════');
    });

    // ─── 4. Graceful Shutdown ─────────────────────────────────
    const shutdown = (signal: string) => {
      logger.info(`\n${signal} received. Shutting down gracefully...`);
      server.close(() => {
        logger.info('HTTP server closed.');
        process.exit(0);
      });

      // Force exit after 10s
      setTimeout(() => {
        logger.error('Forced shutdown after timeout.');
        process.exit(1);
      }, 10_000);
    };

    process.on('SIGTERM', () => shutdown('SIGTERM'));
    process.on('SIGINT', () => shutdown('SIGINT'));

    // ─── 5. Unhandled Rejections ──────────────────────────────
    process.on('unhandledRejection', (reason: unknown) => {
      logger.error('Unhandled Promise Rejection:', { reason });
      // Don't exit — log and continue for MVP
    });

    process.on('uncaughtException', (err: Error) => {
      logger.error('Uncaught Exception:', { message: err.message, stack: err.stack });
      process.exit(1);
    });
  } catch (err) {
    logger.error('Failed to start server:', { error: err });
    process.exit(1);
  }
};

bootstrap();
