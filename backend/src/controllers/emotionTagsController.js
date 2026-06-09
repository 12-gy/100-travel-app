/**
 * Emotion Tags Controller
 */
import { dbAll } from '../db/helpers.js';

/**
 * GET /api/v1/emotion-tags
 */
export function listEmotionTags(req, res) {
  const db = req.app.locals.db;

  const rows = dbAll(db, 'SELECT * FROM emotion_tags ORDER BY intensity DESC');

  res.json({
    success: true,
    data: rows,
    meta: { total: rows.length },
    error: null,
  });
}

/**
 * GET /api/v1/emotion-tags/popular
 */
export function popularEmotionTags(req, res) {
  const db = req.app.locals.db;
  const limit = Math.max(0, parseInt(req.query.limit, 10));
  const effectiveLimit = Number.isNaN(limit) ? 8 : limit;

  // Get all emotion tags
  const allTags = dbAll(db, 'SELECT * FROM emotion_tags ORDER BY intensity DESC');

  // Count experiences per emotion tag
  const tagsWithCounts = allTags.map(tag => {
    const rows = dbAll(
      db,
      "SELECT COUNT(*) as count FROM experiences WHERE emotion_tags LIKE ? AND status = 'published'",
      [`%"${tag.id}"%`]
    );
    return {
      ...tag,
      experience_count: rows[0] ? rows[0].count : 0,
    };
  });

  // Sort by count descending
  tagsWithCounts.sort((a, b) => b.experience_count - a.experience_count);

  // Apply limit (0 means return empty array)
  const data = effectiveLimit > 0
    ? tagsWithCounts.slice(0, effectiveLimit)
    : (effectiveLimit === 0 ? [] : tagsWithCounts);

  res.json({
    success: true,
    data,
    meta: { total: data.length },
    error: null,
  });
}
