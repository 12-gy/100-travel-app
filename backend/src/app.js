/**
 * Express App Factory
 *
 * Creates an Express application with the given SQLite database.
 * This factory pattern allows tests to inject in-memory databases
 * while production uses file-based databases.
 *
 * Route structure:
 *   /api/v1/experiences          — experience CRUD + like
 *   /api/v1/emotion-tags         — emotion tag catalog
 */
import express from 'express';
import cors from 'cors';
import { experiencesRouter } from './routes/experiences.js';
import { emotionTagsRouter } from './routes/emotionTags.js';

/**
 * Create an Express app instance.
 * @param {import('sql.js').Database} db — sql.js database instance
 * @returns {express.Application}
 */
export function createApp(db) {
  const app = express();

  // Middleware
  app.use(cors());
  app.use(express.json());

  // Store db reference on app for routes to access
  app.locals.db = db;

  // Routes
  app.use('/api/v1/experiences', experiencesRouter);
  app.use('/api/v1/emotion-tags', emotionTagsRouter);

  // Health check
  app.get('/api/health', (_req, res) => {
    res.json({ success: true, data: { status: 'ok' } });
  });

  // 404 handler
  app.use((_req, res) => {
    res.status(404).json({
      success: false,
      data: null,
      error: { code: 'NOT_FOUND', message: '接口不存在' },
    });
  });

  // Error handler
  app.use((err, _req, res, _next) => {
    console.error('Unhandled error:', err);
    res.status(500).json({
      success: false,
      data: null,
      error: { code: 'INTERNAL_ERROR', message: '服务器内部错误' },
    });
  });

  return app;
}
