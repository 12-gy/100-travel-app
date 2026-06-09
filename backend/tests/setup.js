/**
 * Test Setup Helper — In-memory SQLite + Pre-seeded Data
 *
 * Creates an isolated test environment for each test suite:
 * 1. In-memory sql.js database (no file on disk, no cross-test pollution)
 * 2. Full SDD schema (6 tables + indexes + triggers)
 * 3. Minimal seed data: 5 emotion tags + 4 experiences
 * 4. Returns { app, db } for supertest assertions
 *
 * 🧠 SUPER POWERS — Test Isolation Design:
 *
 * Each test suite gets its own in-memory database created fresh in
 * beforeAll(). This means:
 *   - Tests never interfere with each other
 *   - No file cleanup needed
 *   - Tests run in parallel safely
 *   - Production database is never touched during testing
 *
 * The seed data is deliberately minimal (5 tags, 4 experiences),
 * covering diverse categories and edge cases (e.g., exp_003 has 0 likes).
 */
import { createApp } from '../src/app.js';
import { createDb, execSchema } from '../src/db/connection.js';

// ─── DDL (from SDD Phase, same as init_db.js) ───
const SCHEMA_SQL = `
CREATE TABLE IF NOT EXISTS emotion_tags (
    id          TEXT PRIMARY KEY,
    name        TEXT NOT NULL UNIQUE,
    display_name_cn TEXT NOT NULL,
    emoji       TEXT NOT NULL,
    color_hex   TEXT NOT NULL,
    intensity   INTEGER NOT NULL CHECK(intensity >= 1 AND intensity <= 10),
    category    TEXT NOT NULL CHECK(category IN ('positive', 'contemplative', 'intense'))
);

CREATE TABLE IF NOT EXISTS experiences (
    id                TEXT PRIMARY KEY,
    title             TEXT NOT NULL,
    slug              TEXT NOT NULL UNIQUE,
    location          TEXT NOT NULL,
    country           TEXT NOT NULL,
    category          TEXT NOT NULL CHECK(category IN (
                          'natural_wonder', 'urban_secret', 'cultural_ritual',
                          'extreme_nature', 'hidden_gem', 'time_capsule', 'sensory_feast'
                      )),
    subcategory       TEXT,
    emotion_tags      TEXT NOT NULL DEFAULT '[]',
    emotion_intensity INTEGER NOT NULL DEFAULT 5 CHECK(emotion_intensity >= 1 AND emotion_intensity <= 10),
    image_url         TEXT NOT NULL,
    image_gallery     TEXT DEFAULT '[]',
    short_description TEXT NOT NULL,
    full_description  TEXT,
    difficulty_level  TEXT NOT NULL DEFAULT 'moderate' CHECK(difficulty_level IN (
                          'easy', 'moderate', 'challenging', 'extreme'
                      )),
    budget_level      TEXT NOT NULL DEFAULT 'moderate' CHECK(budget_level IN (
                          'budget', 'moderate', 'luxury', 'ultra_luxury'
                      )),
    duration_days     INTEGER,
    best_season       TEXT,
    latitude          REAL,
    longitude         REAL,
    likes             INTEGER NOT NULL DEFAULT 0,
    shares            INTEGER NOT NULL DEFAULT 0,
    views             INTEGER NOT NULL DEFAULT 0,
    status            TEXT NOT NULL DEFAULT 'published' CHECK(status IN ('published', 'draft', 'archived')),
    featured          INTEGER NOT NULL DEFAULT 0,
    created_at        TEXT NOT NULL DEFAULT (datetime('now')),
    updated_at        TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS user_interactions (
    id             TEXT PRIMARY KEY,
    user_id        TEXT NOT NULL,
    experience_id  TEXT NOT NULL,
    action_type    TEXT NOT NULL CHECK(action_type IN ('view', 'like', 'save', 'share', 'heart')),
    created_at     TEXT NOT NULL DEFAULT (datetime('now')),
    FOREIGN KEY (experience_id) REFERENCES experiences(id) ON DELETE CASCADE
);

CREATE INDEX IF NOT EXISTS idx_experiences_category ON experiences(category);
CREATE INDEX IF NOT EXISTS idx_experiences_country ON experiences(country);
CREATE INDEX IF NOT EXISTS idx_experiences_difficulty ON experiences(difficulty_level);
CREATE INDEX IF NOT EXISTS idx_experiences_likes ON experiences(likes DESC);
CREATE INDEX IF NOT EXISTS idx_experiences_created_at ON experiences(created_at DESC);
`;

// ─── Test Seed Data ───

const TEST_EMOTION_TAGS = [
  ['awe',     'awe',     '敬畏', '🤯', '#7C3AED', 9, 'intense'],
  ['serenity','serenity','宁静', '🧘', '#06B6D4', 2, 'contemplative'],
  ['euphoria','euphoria','狂喜', '🌈', '#EC4899', 10, 'intense'],
  ['nostalgia','nostalgia','怀旧','🌅', '#F97316', 5, 'contemplative'],
  ['wonder',  'wonder',  '惊奇', '✨', '#F59E0B', 7, 'positive'],
];

const TEST_EXPERIENCES = [
  {
    id: 'test_exp_001', title: 'Test: 冰岛蓝冰洞', slug: 'test-iceland-ice-cave',
    location: '瓦特纳冰川', country: '冰岛', category: 'natural_wonder', subcategory: '冰川探险',
    emotion_tags: '["awe","serenity"]', emotion_intensity: 9,
    image_url: 'https://example.com/img1.jpg', image_gallery: '[]',
    short_description: '进入万年蓝冰洞。', full_description: '...',
    difficulty_level: 'challenging', budget_level: 'luxury', duration_days: 3,
    best_season: 'winter', latitude: 64.0, longitude: -17.0,
    likes: 100, shares: 10, views: 500, featured: 1,
  },
  {
    id: 'test_exp_002', title: 'Test: 墨西哥亡灵节', slug: 'test-mexico-dia',
    location: '瓦哈卡', country: '墨西哥', category: 'cultural_ritual', subcategory: '亡灵节',
    emotion_tags: '["euphoria","nostalgia"]', emotion_intensity: 8,
    image_url: 'https://example.com/img2.jpg', image_gallery: '[]',
    short_description: '金色万寿菊的海洋。', full_description: '...',
    difficulty_level: 'easy', budget_level: 'moderate', duration_days: 5,
    best_season: 'autumn', latitude: 17.0, longitude: -96.0,
    likes: 200, shares: 20, views: 1000, featured: 1,
  },
  {
    id: 'test_exp_003', title: 'Test: 零赞体验', slug: 'test-zero-likes',
    location: '无人问津镇', country: '中国', category: 'urban_secret', subcategory: '隐藏角落',
    emotion_tags: '["wonder"]', emotion_intensity: 3,
    image_url: 'https://example.com/img3.jpg', image_gallery: '[]',
    short_description: '一个没人发现的角落。', full_description: '...',
    difficulty_level: 'easy', budget_level: 'budget', duration_days: 1,
    best_season: 'all', latitude: 30.0, longitude: 120.0,
    likes: 0, shares: 0, views: 10, featured: 0,
  },
  {
    id: 'test_exp_004', title: 'Test: 多情绪标签体验', slug: 'test-multi-emotion',
    location: '情绪镇', country: '日本', category: 'sensory_feast', subcategory: '多感体验',
    emotion_tags: '["awe","euphoria","serenity","wonder","nostalgia"]', emotion_intensity: 7,
    image_url: 'https://example.com/img4.jpg', image_gallery: '[]',
    short_description: '五种情绪交织。', full_description: '...',
    difficulty_level: 'moderate', budget_level: 'moderate', duration_days: 2,
    best_season: 'spring', latitude: 35.0, longitude: 139.0,
    likes: 50, shares: 5, views: 250, featured: 0,
  },
];

// ─── Setup / Teardown ───

let dbHandle = null;

export async function setupTestDb() {
  const { db } = await createDb(':memory:');
  execSchema(db, SCHEMA_SQL);

  // Seed emotion tags
  const insertTag = db.prepare(
    'INSERT INTO emotion_tags (id, name, display_name_cn, emoji, color_hex, intensity, category) VALUES (?, ?, ?, ?, ?, ?, ?)'
  );
  for (const tag of TEST_EMOTION_TAGS) {
    insertTag.run(tag);
  }
  insertTag.free();

  // Seed experiences
  const insertExp = db.prepare(`
    INSERT INTO experiences (
      id, title, slug, location, country, category, subcategory,
      emotion_tags, emotion_intensity, image_url, image_gallery,
      short_description, full_description, difficulty_level, budget_level,
      duration_days, best_season, latitude, longitude,
      likes, shares, views, featured
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);
  for (const exp of TEST_EXPERIENCES) {
    insertExp.run([
      exp.id, exp.title, exp.slug, exp.location, exp.country, exp.category, exp.subcategory,
      exp.emotion_tags, exp.emotion_intensity, exp.image_url, exp.image_gallery,
      exp.short_description, exp.full_description, exp.difficulty_level, exp.budget_level,
      exp.duration_days, exp.best_season, exp.latitude, exp.longitude,
      exp.likes, exp.shares, exp.views, exp.featured,
    ]);
  }
  insertExp.free();

  dbHandle = { db };
  return dbHandle;
}

export function getTestApp(dbHandle) {
  return createApp(dbHandle.db);
}

export function closeTestDb(dbHandle) {
  if (dbHandle && dbHandle.db) {
    dbHandle.db.close();
  }
}
