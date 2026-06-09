#!/usr/bin/env node
/**
 * Database initialization script.
 *
 * Creates travel.db with the full SDD schema + seed data.
 * Run: npm run db:init
 *
 * This script is idempotent — if travel.db already exists,
 * it recreates it from scratch.
 */
import { createDb, execSchema } from './connection.js';
import { existsSync, unlinkSync } from 'fs';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';
import { v4 as uuidv4 } from 'uuid';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const DB_PATH = join(__dirname, 'travel.db');

// ─── DDL Schema (from SDD Phase) ───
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

CREATE TABLE IF NOT EXISTS users (
    id                 TEXT PRIMARY KEY,
    nickname           TEXT NOT NULL,
    avatar_url         TEXT,
    preferred_emotions TEXT DEFAULT '[]',
    travel_style       TEXT NOT NULL DEFAULT 'explorer' CHECK(travel_style IN (
                           'explorer', 'relaxer', 'thrill_seeker', 'culture_hunter', 'foodie'
                       )),
    created_at         TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS user_interactions (
    id             TEXT PRIMARY KEY,
    user_id        TEXT NOT NULL,
    experience_id  TEXT NOT NULL,
    action_type    TEXT NOT NULL CHECK(action_type IN (
                       'view', 'like', 'save', 'share', 'heart'
                   )),
    created_at     TEXT NOT NULL DEFAULT (datetime('now')),
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (experience_id) REFERENCES experiences(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS collections (
    id              TEXT PRIMARY KEY,
    title           TEXT NOT NULL,
    slug            TEXT NOT NULL UNIQUE,
    description     TEXT,
    theme_emotion   TEXT,
    cover_image_url TEXT,
    sort_order      INTEGER NOT NULL DEFAULT 0,
    created_at      TEXT NOT NULL DEFAULT (datetime('now')),
    FOREIGN KEY (theme_emotion) REFERENCES emotion_tags(id) ON DELETE SET NULL
);

CREATE TABLE IF NOT EXISTS collection_experiences (
    collection_id TEXT NOT NULL,
    experience_id TEXT NOT NULL,
    sort_order    INTEGER NOT NULL DEFAULT 0,
    PRIMARY KEY (collection_id, experience_id),
    FOREIGN KEY (collection_id) REFERENCES collections(id) ON DELETE CASCADE,
    FOREIGN KEY (experience_id) REFERENCES experiences(id) ON DELETE CASCADE
);

-- Indexes
CREATE INDEX IF NOT EXISTS idx_experiences_category ON experiences(category);
CREATE INDEX IF NOT EXISTS idx_experiences_country ON experiences(country);
CREATE INDEX IF NOT EXISTS idx_experiences_difficulty ON experiences(difficulty_level);
CREATE INDEX IF NOT EXISTS idx_experiences_budget ON experiences(budget_level);
CREATE INDEX IF NOT EXISTS idx_experiences_featured ON experiences(featured);
CREATE INDEX IF NOT EXISTS idx_experiences_status ON experiences(status);
CREATE INDEX IF NOT EXISTS idx_experiences_emotion_intensity ON experiences(emotion_intensity);
CREATE INDEX IF NOT EXISTS idx_experiences_likes ON experiences(likes DESC);
CREATE INDEX IF NOT EXISTS idx_experiences_views ON experiences(views DESC);
CREATE INDEX IF NOT EXISTS idx_experiences_created_at ON experiences(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_experiences_country_cat ON experiences(country, category);
CREATE INDEX IF NOT EXISTS idx_interactions_user ON user_interactions(user_id);
CREATE INDEX IF NOT EXISTS idx_interactions_experience ON user_interactions(experience_id);
CREATE INDEX IF NOT EXISTS idx_interactions_user_action ON user_interactions(user_id, action_type);
CREATE INDEX IF NOT EXISTS idx_interactions_created ON user_interactions(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_collections_theme ON collections(theme_emotion);
CREATE INDEX IF NOT EXISTS idx_collections_sort ON collections(sort_order);
CREATE INDEX IF NOT EXISTS idx_col_exp_collection ON collection_experiences(collection_id, sort_order);

-- Trigger: auto-update updated_at
CREATE TRIGGER IF NOT EXISTS trg_experiences_updated_at
    AFTER UPDATE ON experiences
    FOR EACH ROW
BEGIN
    UPDATE experiences SET updated_at = datetime('now') WHERE id = NEW.id;
END;
`;

// ─── Seed Data ───

const EMOTION_TAGS = [
  ['awe',         'awe',         '敬畏',   '🤯', '#7C3AED', 9,  'intense'],
  ['serenity',    'serenity',    '宁静',   '🧘', '#06B6D4', 2,  'contemplative'],
  ['wonder',      'wonder',      '惊奇',   '✨', '#F59E0B', 7,  'positive'],
  ['excitement',  'excitement',  '兴奋',   '🔥', '#EF4444', 8,  'intense'],
  ['nostalgia',   'nostalgia',   '怀旧',   '🌅', '#F97316', 5,  'contemplative'],
  ['euphoria',    'euphoria',    '狂喜',   '🌈', '#EC4899', 10, 'intense'],
  ['curiosity',   'curiosity',   '好奇',   '🔍', '#8B5CF6', 6,  'positive'],
  ['tranquility', 'tranquility', '安然',   '🌿', '#10B981', 1,  'contemplative'],
  ['thrill',      'thrill',      '战栗',   '⚡', '#F43F5E', 9,  'intense'],
  ['melancholy',  'melancholy',  '惆怅',   '🌧️', '#6B7280', 4,  'contemplative'],
  ['gratitude',   'gratitude',   '感恩',   '🙏', '#14B8A6', 6,  'positive'],
  ['solitude',    'solitude',    '孤独之美','🏔️', '#3B82F6', 3,  'contemplative'],
  ['amazement',   'amazement',   '震撼',   '💥', '#D946EF', 8,  'intense'],
  ['warmth',      'warmth',      '温暖',   '🕯️', '#FBBF24', 4,  'positive'],
  ['mystery',     'mystery',     '神秘',   '🌙', '#6366F1', 7,  'positive'],
];

const SEED_EXPERIENCES = [
  {
    id: 'exp_001', title: '冰岛蓝冰洞——行走在地球的静脉里', slug: 'iceland-blue-ice-cave',
    location: '瓦特纳冰川', country: '冰岛', category: 'natural_wonder', subcategory: '冰川探险',
    emotion_tags: JSON.stringify(['awe','thrill','mystery']), emotion_intensity: 9,
    image_url: 'https://images.unsplash.com/photo-1506260408121-e353d40b4e26?w=800&q=80',
    image_gallery: JSON.stringify([
      'https://images.unsplash.com/photo-1506260408121-e353d40b4e26?w=1200&q=80',
      'https://images.unsplash.com/photo-1476610182048-b716b6b2a292?w=1200&q=80',
    ]),
    short_description: '进入万年蓝冰洞窟，听见冰川的呼吸声。',
    full_description: '每年冬季，瓦特纳冰川的融水在冰层下重新冻结，形成转瞬即逝的蓝冰洞...',
    difficulty_level: 'challenging', budget_level: 'luxury', duration_days: 3,
    best_season: 'winter', latitude: 64.0167, longitude: -16.9667,
    likes: 2847, shares: 632, views: 15200, featured: 1,
  },
  {
    id: 'exp_002', title: '墨西哥亡灵节——与逝者共舞的夜晚', slug: 'mexico-dia-de-muertos',
    location: '瓦哈卡市', country: '墨西哥', category: 'cultural_ritual', subcategory: '亡灵节庆典',
    emotion_tags: JSON.stringify(['euphoria','nostalgia','warmth']), emotion_intensity: 8,
    image_url: 'https://images.unsplash.com/photo-1604275189986-04489a716e2e?w=800&q=80',
    image_gallery: JSON.stringify([
      'https://images.unsplash.com/photo-1604275189986-04489a716e2e?w=1200&q=80',
    ]),
    short_description: '当整座城市变成金色万寿菊的海洋，死亡不再是终点。',
    full_description: '每年11月1-2日，墨西哥人相信逝去的亲人会回到人间...',
    difficulty_level: 'easy', budget_level: 'moderate', duration_days: 5,
    best_season: 'autumn', latitude: 17.0732, longitude: -96.7266,
    likes: 4102, shares: 1204, views: 28000, featured: 1,
  },
  {
    id: 'exp_003', title: '日本足利紫藤隧道——走进宫崎骏的调色盘', slug: 'japan-ashikaga-wisteria',
    location: '足利花卉公园', country: '日本', category: 'sensory_feast', subcategory: '花海奇观',
    emotion_tags: JSON.stringify(['wonder','serenity','gratitude']), emotion_intensity: 7,
    image_url: 'https://images.unsplash.com/photo-1522383225653-ed111181a951?w=800&q=80',
    image_gallery: JSON.stringify([
      'https://images.unsplash.com/photo-1522383225653-ed111181a951?w=1200&q=80',
    ]),
    short_description: '150年树龄的紫藤瀑布从头顶倾泻，空气是甜的。',
    full_description: '足利花卉公园有一株树龄超过150年的大藤...',
    difficulty_level: 'easy', budget_level: 'budget', duration_days: 1,
    best_season: 'spring', latitude: 36.3154, longitude: 139.5214,
    likes: 5630, shares: 2100, views: 45000, featured: 1,
  },
  {
    id: 'exp_004', title: '土库曼斯坦地狱之门——燃烧了50年的火焰坑', slug: 'turkmenistan-door-to-hell',
    location: '达尔瓦扎', country: '土库曼斯坦', category: 'extreme_nature', subcategory: '火焰奇观',
    emotion_tags: JSON.stringify(['amazement','thrill','curiosity']), emotion_intensity: 9,
    image_url: 'https://images.unsplash.com/photo-1506197603052-3cc9c3a201bd?w=800&q=80',
    image_gallery: JSON.stringify([]),
    short_description: '沙漠中央一个直径70米的巨坑，火焰在其中永不停歇。',
    full_description: '1971年，苏联地质学家在卡拉库姆沙漠钻探天然气时...',
    difficulty_level: 'challenging', budget_level: 'moderate', duration_days: 2,
    best_season: 'all', latitude: 40.2526, longitude: 58.4396,
    likes: 1890, shares: 567, views: 12500, featured: 0,
  },
  {
    id: 'exp_005', title: '重庆地下核工厂——探访816地下核工程', slug: 'chongqing-816-nuclear-bunker',
    location: '重庆涪陵', country: '中国', category: 'urban_secret', subcategory: '冷战遗迹',
    emotion_tags: JSON.stringify(['mystery','melancholy','curiosity']), emotion_intensity: 7,
    image_url: 'https://images.unsplash.com/photo-1559827291-baf8ef4d328b?w=800&q=80',
    image_gallery: JSON.stringify([]),
    short_description: '世界最大人工洞体——6万士兵秘密建造17年的地下城市。',
    full_description: '重庆涪陵的深山里，藏着一个世界最大的人工洞体...',
    difficulty_level: 'easy', budget_level: 'budget', duration_days: 1,
    best_season: 'all', latitude: 29.5630, longitude: 107.4030,
    likes: 1230, shares: 345, views: 8900, featured: 0,
  },
  {
    id: 'exp_006', title: '法罗群岛——北大西洋尽头的孤独草顶屋', slug: 'faroe-islands-grass-roofs',
    location: '瑟沃格镇', country: '法罗群岛', category: 'hidden_gem', subcategory: '海岛隐居',
    emotion_tags: JSON.stringify(['solitude','tranquility','awe']), emotion_intensity: 5,
    image_url: 'https://images.unsplash.com/photo-1536782376842-5f2d4e75b1dc?w=800&q=80',
    image_gallery: JSON.stringify([]),
    short_description: '在世界的边缘，拥有一座长满青草的屋顶和整片海洋。',
    full_description: '法罗群岛是北大西洋上18个火山岛的集合...',
    difficulty_level: 'moderate', budget_level: 'moderate', duration_days: 7,
    best_season: 'summer', latitude: 62.0097, longitude: -6.7751,
    likes: 2100, shares: 890, views: 16200, featured: 1,
  },
  {
    id: 'exp_007', title: '印度洒红节——被彩色粉末轰炸的狂欢', slug: 'india-holi-festival',
    location: '温达文', country: '印度', category: 'cultural_ritual', subcategory: '色彩狂欢',
    emotion_tags: JSON.stringify(['euphoria','excitement','warmth']), emotion_intensity: 10,
    image_url: 'https://images.unsplash.com/photo-1551632811-561732d1e306?w=800&q=80',
    image_gallery: JSON.stringify([]),
    short_description: '陌生人朝你扔彩色粉末并大笑——这是祝福，不是攻击。',
    full_description: '洒红节是印度最狂野的节日...',
    difficulty_level: 'easy', budget_level: 'budget', duration_days: 3,
    best_season: 'spring', latitude: 27.5674, longitude: 77.6934,
    likes: 3820, shares: 1340, views: 31000, featured: 1,
  },
  {
    id: 'exp_008', title: '玻利维亚天空之镜——站在宇宙的镜面上', slug: 'bolivia-salar-de-uyuni',
    location: '乌尤尼盐沼', country: '玻利维亚', category: 'natural_wonder', subcategory: '盐沼奇观',
    emotion_tags: JSON.stringify(['awe','serenity','wonder']), emotion_intensity: 8,
    image_url: 'https://images.unsplash.com/photo-1547471080-7ccb687cea9d?w=800&q=80',
    image_gallery: JSON.stringify([]),
    short_description: '雨季时，世界最大的盐沼变成一面10,000平方公里的镜子。',
    full_description: '乌尤尼盐沼是世界上最大的盐滩...',
    difficulty_level: 'moderate', budget_level: 'moderate', duration_days: 4,
    best_season: 'summer', latitude: -20.1338, longitude: -67.4891,
    likes: 6200, shares: 2890, views: 52000, featured: 1,
  },
  {
    id: 'exp_009', title: '摩洛哥舍夫沙万——被涂成蓝色的整座山城', slug: 'morocco-chefchaouen-blue-city',
    location: '舍夫沙万', country: '摩洛哥', category: 'hidden_gem', subcategory: '蓝色之城',
    emotion_tags: JSON.stringify(['serenity','curiosity','mystery']), emotion_intensity: 6,
    image_url: 'https://images.unsplash.com/photo-1559305289-4c31700ba9cb?w=800&q=80',
    image_gallery: JSON.stringify([]),
    short_description: '每一面墙、每一级台阶、每一个花盆都是蓝色的。',
    full_description: '舍夫沙万——摩洛哥里夫山脉中的一座小城...',
    difficulty_level: 'easy', budget_level: 'budget', duration_days: 3,
    best_season: 'all', latitude: 35.1688, longitude: -5.2636,
    likes: 4900, shares: 1670, views: 38500, featured: 1,
  },
  {
    id: 'exp_010', title: '挪威特罗姆瑟极光——在北极圈追光', slug: 'norway-tromso-northern-lights',
    location: '特罗姆瑟', country: '挪威', category: 'natural_wonder', subcategory: '极光追逐',
    emotion_tags: JSON.stringify(['awe','euphoria','gratitude']), emotion_intensity: 10,
    image_url: 'https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=800&q=80',
    image_gallery: JSON.stringify([]),
    short_description: '绿色光带在头顶舞动，萨米人说那是先祖的灵魂在跳舞。',
    full_description: '每年9月到次年3月，特罗姆瑟是世界上观赏北极光的最佳地点之一...',
    difficulty_level: 'moderate', budget_level: 'luxury', duration_days: 4,
    best_season: 'winter', latitude: 69.6492, longitude: 18.9553,
    likes: 5100, shares: 2200, views: 42000, featured: 1,
  },
];

const SEED_COLLECTIONS = [
  {
    id: 'col_001', title: '那些让你起鸡皮疙瘩的瞬间', slug: 'goosebumps-moments',
    description: '精选会让你不由自主屏住呼吸的旅行体验', theme_emotion: 'awe',
    cover_image_url: 'https://images.unsplash.com/photo-1506197603052-3cc9c3a201bd?w=600&q=80',
    sort_order: 1,
    experience_ids: ['exp_001','exp_004','exp_008','exp_010'],
  },
  {
    id: 'col_002', title: '彩色就是最好的治愈', slug: 'color-is-therapy',
    description: '从洒红节的彩虹到紫藤隧道，让色彩洗刷你的感官', theme_emotion: 'euphoria',
    cover_image_url: 'https://images.unsplash.com/photo-1551632811-561732d1e306?w=600&q=80',
    sort_order: 2,
    experience_ids: ['exp_003','exp_007','exp_009'],
  },
  {
    id: 'col_003', title: '一个人也要去的旅行', slug: 'solo-travel-essentials',
    description: '孤独不是目的，与自己对谈才是', theme_emotion: 'solitude',
    cover_image_url: 'https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?w=600&q=80',
    sort_order: 3,
    experience_ids: ['exp_005','exp_006','exp_008','exp_010'],
  },
];

// ─── Main ───

async function main() {
  console.log('🔧 Initializing database...');

  // Remove existing database (idempotent)
  if (existsSync(DB_PATH)) {
    unlinkSync(DB_PATH);
    console.log('  Removed existing travel.db');
  }

  // Create fresh database
  const { db, save, close } = await createDb(DB_PATH);

  // 1. Execute schema DDL
  console.log('  Creating schema...');
  execSchema(db, SCHEMA_SQL);

  // 2. Insert emotion tags
  console.log('  Seeding emotion tags...');
  const insertTag = db.prepare(
    'INSERT INTO emotion_tags (id, name, display_name_cn, emoji, color_hex, intensity, category) VALUES (?, ?, ?, ?, ?, ?, ?)'
  );
  for (const tag of EMOTION_TAGS) {
    insertTag.run(tag);
  }
  insertTag.free();

  // 3. Insert experiences
  console.log('  Seeding experiences...');
  const insertExp = db.prepare(`
    INSERT INTO experiences (
      id, title, slug, location, country, category, subcategory,
      emotion_tags, emotion_intensity, image_url, image_gallery,
      short_description, full_description, difficulty_level, budget_level,
      duration_days, best_season, latitude, longitude,
      likes, shares, views, featured
    ) VALUES (
      ?, ?, ?, ?, ?, ?, ?,
      ?, ?, ?, ?,
      ?, ?, ?, ?,
      ?, ?, ?, ?,
      ?, ?, ?, ?
    )
  `);
  for (const exp of SEED_EXPERIENCES) {
    insertExp.run([
      exp.id, exp.title, exp.slug, exp.location, exp.country, exp.category, exp.subcategory,
      exp.emotion_tags, exp.emotion_intensity, exp.image_url, exp.image_gallery,
      exp.short_description, exp.full_description, exp.difficulty_level, exp.budget_level,
      exp.duration_days, exp.best_season, exp.latitude, exp.longitude,
      exp.likes, exp.shares, exp.views, exp.featured,
    ]);
  }
  insertExp.free();

  // 4. Insert collections
  console.log('  Seeding collections...');
  const insertCol = db.prepare(
    'INSERT INTO collections (id, title, slug, description, theme_emotion, cover_image_url, sort_order) VALUES (?, ?, ?, ?, ?, ?, ?)'
  );
  const insertColExp = db.prepare(
    'INSERT INTO collection_experiences (collection_id, experience_id, sort_order) VALUES (?, ?, ?)'
  );
  for (const col of SEED_COLLECTIONS) {
    insertCol.run([col.id, col.title, col.slug, col.description, col.theme_emotion, col.cover_image_url, col.sort_order]);
    col.experience_ids.forEach((eid, idx) => {
      insertColExp.run([col.id, eid, idx]);
    });
  }
  insertCol.free();
  insertColExp.free();

  // Save and close
  save();
  close();

  console.log(`✅ Database created: ${DB_PATH}`);
  console.log(`   - ${EMOTION_TAGS.length} emotion tags`);
  console.log(`   - ${SEED_EXPERIENCES.length} experiences`);
  console.log(`   - ${SEED_COLLECTIONS.length} collections`);
}

main().catch(err => {
  console.error('❌ Database init failed:', err);
  process.exit(1);
});
