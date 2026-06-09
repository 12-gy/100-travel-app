/**
 * Experiences Controller
 *
 * Handles business logic for experience endpoints.
 * Uses sql.js via dbAll/dbGet/dbRun helpers (sql.js has no .all() method).
 */
import { dbAll, dbGet, dbRun } from '../db/helpers.js';

/**
 * GET /api/v1/experiences
 *
 * Supported query params: page, page_size, category, emotion, difficulty,
 *                         budget, country, season, featured, sort, order
 */
export function listExperiences(req, res) {
  const db = req.app.locals.db;

  // ─── Parse & sanitize query params ───
  const page = Math.max(1, parseInt(req.query.page, 10) || 1);
  const pageSize = Math.min(100, Math.max(1, parseInt(req.query.page_size, 10) || 20));
  const category = req.query.category || null;
  const emotion = req.query.emotion || null;
  const difficulty = req.query.difficulty || null;
  const featured = req.query.featured !== undefined ? parseInt(req.query.featured, 10) : null;
  const sort = ['likes', 'views', 'created_at', 'emotion_intensity'].includes(req.query.sort)
    ? req.query.sort
    : 'created_at';
  const order = req.query.order === 'asc' ? 'ASC' : 'DESC';

  // ─── Build WHERE clause ───
  const conditions = ["status = 'published'"];
  const params = [];

  if (category) {
    conditions.push('category = ?');
    params.push(category);
  }
  if (difficulty) {
    conditions.push('difficulty_level = ?');
    params.push(difficulty);
  }
  if (featured !== null) {
    conditions.push('featured = ?');
    params.push(featured);
  }
  if (emotion) {
    const emotions = emotion.split(',');
    const emotionConditions = emotions.map(() => "emotion_tags LIKE ?");
    conditions.push(`(${emotionConditions.join(' OR ')})`);
    emotions.forEach(e => params.push(`%"${e.trim()}"%`));
  }

  const whereClause = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';

  // ─── Count total ───
  const countRow = dbGet(db, `SELECT COUNT(*) as total FROM experiences ${whereClause}`, params);
  const total = countRow ? countRow.total : 0;

  // ─── Fetch page ───
  const offset = (page - 1) * pageSize;
  const dataSql = `SELECT * FROM experiences ${whereClause} ORDER BY ${sort} ${order} LIMIT ? OFFSET ?`;
  const rows = dbAll(db, dataSql, [...params, pageSize, offset]);

  // Parse JSON fields
  const data = rows.map(parseExperienceRow);

  res.json({
    success: true,
    data,
    meta: {
      page,
      page_size: pageSize,
      total,
      total_pages: Math.ceil(total / pageSize),
    },
    error: null,
  });
}

/**
 * GET /api/v1/experiences/:id
 */
export function getExperience(req, res) {
  const db = req.app.locals.db;
  const { id } = req.params;

  // Try by ID first, then by slug
  let row = dbGet(db, 'SELECT * FROM experiences WHERE id = ?', [id]);

  if (!row) {
    row = dbGet(db, 'SELECT * FROM experiences WHERE slug = ?', [id]);
  }

  if (!row) {
    return res.status(404).json({
      success: false,
      data: null,
      error: { code: 'EXPERIENCE_NOT_FOUND', message: '体验不存在' },
    });
  }

  const data = parseExperienceRow(row);

  // Increment view count
  dbRun(db, 'UPDATE experiences SET views = views + 1 WHERE id = ?', [row.id]);

  res.json({
    success: true,
    data,
    meta: null,
    error: null,
  });
}

/**
 * POST /api/v1/experiences/like/:id
 */
export function likeExperience(req, res) {
  const db = req.app.locals.db;
  const { id } = req.params;

  // Check existence
  const exp = dbGet(db, 'SELECT id, likes FROM experiences WHERE id = ?', [id]);
  if (!exp) {
    return res.status(404).json({
      success: false,
      data: null,
      error: { code: 'EXPERIENCE_NOT_FOUND', message: '体验不存在' },
    });
  }

  // Increment
  dbRun(db, "UPDATE experiences SET likes = likes + 1, updated_at = datetime('now') WHERE id = ?", [id]);

  // Return updated count
  const updated = dbGet(db, 'SELECT likes FROM experiences WHERE id = ?', [id]);

  res.json({
    success: true,
    data: { id, likes: updated.likes },
    meta: null,
    error: null,
  });
}

// ─── Helpers ───

function parseExperienceRow(row) {
  if (!row) return null;
  return {
    ...row,
    emotion_tags: safeJsonParse(row.emotion_tags, []),
    image_gallery: safeJsonParse(row.image_gallery, []),
  };
}

function safeJsonParse(str, fallback) {
  try {
    return JSON.parse(str);
  } catch {
    return fallback;
  }
}
