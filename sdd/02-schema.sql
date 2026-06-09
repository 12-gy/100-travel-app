-- ============================================================================
-- 100种不可思议旅行 — SQLite 数据库 Schema
-- SDD Phase: Data-Driven Schema Definition
-- Version: 1.0.0 | Date: 2026-06-09
-- ============================================================================

PRAGMA journal_mode = WAL;
PRAGMA foreign_keys = ON;

-- ============================================================================
-- 1. emotion_tags — 情绪标签字典表
-- 解决"缺乏情绪共鸣"痛点：提供标准化的情绪分类体系
-- ============================================================================
CREATE TABLE IF NOT EXISTS emotion_tags (
    id          TEXT PRIMARY KEY,                -- e.g., 'awe', 'serenity'
    name        TEXT NOT NULL UNIQUE,            -- English identifier
    display_name_cn TEXT NOT NULL,               -- 中文显示名
    emoji       TEXT NOT NULL,                   -- 对应 Emoji 符号
    color_hex   TEXT NOT NULL,                   -- 前端展示色 (#RRGGBB)
    intensity   INTEGER NOT NULL CHECK(intensity >= 1 AND intensity <= 10),
    category    TEXT NOT NULL CHECK(category IN ('positive', 'contemplative', 'intense'))
);

-- ============================================================================
-- 2. experiences — 旅行体验核心表
-- 解决"内容同质化"痛点：多维分类 + 情绪绑定 + 难度/预算分层
-- ============================================================================
CREATE TABLE IF NOT EXISTS experiences (
    id                TEXT PRIMARY KEY,           -- UUID v4
    title             TEXT NOT NULL,              -- 体验标题
    slug              TEXT NOT NULL UNIQUE,        -- URL 友好标识
    location          TEXT NOT NULL,              -- 具体地点
    country           TEXT NOT NULL,              -- 所属国家/地区
    category          TEXT NOT NULL CHECK(category IN (
                          'natural_wonder',       -- 自然奇观
                          'urban_secret',         -- 城市秘境
                          'cultural_ritual',      -- 文化仪式
                          'extreme_nature',       -- 极限自然
                          'hidden_gem',           -- 隐世之地
                          'time_capsule',         -- 时光胶囊
                          'sensory_feast'         -- 感官盛宴
                      )),
    subcategory       TEXT,                       -- 开放子分类（运营扩展）
    emotion_tags      TEXT NOT NULL DEFAULT '[]', -- JSON Array<emotion_tag.id>
    emotion_intensity INTEGER NOT NULL DEFAULT 5 CHECK(emotion_intensity >= 1 AND emotion_intensity <= 10),
    image_url         TEXT NOT NULL,              -- 主展示图 URL
    image_gallery     TEXT DEFAULT '[]',          -- JSON Array<image_url>
    short_description TEXT NOT NULL,              -- 一句话摘要 (≤50字)
    full_description  TEXT,                       -- 完整描述 (Markdown)
    difficulty_level  TEXT NOT NULL DEFAULT 'moderate' CHECK(difficulty_level IN (
                          'easy',                 -- 轻松
                          'moderate',             -- 适中
                          'challenging',          -- 挑战
                          'extreme'               -- 极限
                      )),
    budget_level      TEXT NOT NULL DEFAULT 'moderate' CHECK(budget_level IN (
                          'budget',               -- 背包客
                          'moderate',             -- 舒适型
                          'luxury',               -- 奢华型
                          'ultra_luxury'          -- 顶奢
                      )),
    duration_days     INTEGER,                   -- 建议体验天数
    best_season       TEXT,                       -- 最佳季节 (spring/summer/autumn/winter/all)
    latitude          REAL,                       -- 纬度
    longitude         REAL,                       -- 经度
    likes             INTEGER NOT NULL DEFAULT 0, -- 心动次数
    shares            INTEGER NOT NULL DEFAULT 0, -- 分享次数
    views             INTEGER NOT NULL DEFAULT 0, -- 浏览人次
    status            TEXT NOT NULL DEFAULT 'published' CHECK(status IN ('published', 'draft', 'archived')),
    featured          INTEGER NOT NULL DEFAULT 0, -- 是否精选 (0/1)
    created_at        TEXT NOT NULL DEFAULT (datetime('now')),
    updated_at        TEXT NOT NULL DEFAULT (datetime('now'))
);

-- ============================================================================
-- 3. users — 用户表
-- 支撑个性化推荐：记录用户偏好情绪和旅行风格
-- ============================================================================
CREATE TABLE IF NOT EXISTS users (
    id                 TEXT PRIMARY KEY,           -- UUID v4
    nickname           TEXT NOT NULL,              -- 昵称
    avatar_url         TEXT,                       -- 头像 URL
    preferred_emotions TEXT DEFAULT '[]',          -- JSON Array<emotion_tag.id>
    travel_style       TEXT NOT NULL DEFAULT 'explorer' CHECK(travel_style IN (
                           'explorer',             -- 探索者
                           'relaxer',              -- 度假者
                           'thrill_seeker',        -- 冒险家
                           'culture_hunter',       -- 文化猎人
                           'foodie'                -- 美食家
                       )),
    created_at         TEXT NOT NULL DEFAULT (datetime('now'))
);

-- ============================================================================
-- 4. user_interactions — 用户交互埋点
-- 为推荐引擎积累行为数据
-- ============================================================================
CREATE TABLE IF NOT EXISTS user_interactions (
    id             TEXT PRIMARY KEY,               -- UUID v4
    user_id        TEXT NOT NULL,
    experience_id  TEXT NOT NULL,
    action_type    TEXT NOT NULL CHECK(action_type IN (
                       'view',                     -- 浏览
                       'like',                     -- 心动
                       'save',                     -- 收藏
                       'share',                    -- 分享
                       'heart'                     -- 超喜欢
                   )),
    created_at     TEXT NOT NULL DEFAULT (datetime('now')),
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (experience_id) REFERENCES experiences(id) ON DELETE CASCADE
);

-- ============================================================================
-- 5. collections — 精选合集
-- 按情绪主题或场景策划的内容集合
-- ============================================================================
CREATE TABLE IF NOT EXISTS collections (
    id              TEXT PRIMARY KEY,              -- UUID v4
    title           TEXT NOT NULL,                 -- 合集标题
    slug            TEXT NOT NULL UNIQUE,           -- URL 友好标识
    description     TEXT,                          -- 合集描述
    theme_emotion   TEXT,                          -- 主题情绪标签 (FK → emotion_tags.id)
    cover_image_url TEXT,                          -- 封面图
    sort_order      INTEGER NOT NULL DEFAULT 0,    -- 展示权重
    created_at      TEXT NOT NULL DEFAULT (datetime('now')),
    FOREIGN KEY (theme_emotion) REFERENCES emotion_tags(id) ON DELETE SET NULL
);

-- ============================================================================
-- 6. collection_experiences — 合集-体验关联表
-- N:M 关联，支持同一体验出现在多个合集中
-- ============================================================================
CREATE TABLE IF NOT EXISTS collection_experiences (
    collection_id TEXT NOT NULL,
    experience_id TEXT NOT NULL,
    sort_order    INTEGER NOT NULL DEFAULT 0,
    PRIMARY KEY (collection_id, experience_id),
    FOREIGN KEY (collection_id) REFERENCES collections(id) ON DELETE CASCADE,
    FOREIGN KEY (experience_id) REFERENCES experiences(id) ON DELETE CASCADE
);

-- ============================================================================
-- 索引设计
-- ============================================================================

-- experiences 高频查询索引
CREATE INDEX IF NOT EXISTS idx_experiences_category
    ON experiences(category);
CREATE INDEX IF NOT EXISTS idx_experiences_country
    ON experiences(country);
CREATE INDEX IF NOT EXISTS idx_experiences_difficulty
    ON experiences(difficulty_level);
CREATE INDEX IF NOT EXISTS idx_experiences_budget
    ON experiences(budget_level);
CREATE INDEX IF NOT EXISTS idx_experiences_featured
    ON experiences(featured);
CREATE INDEX IF NOT EXISTS idx_experiences_status
    ON experiences(status);
CREATE INDEX IF NOT EXISTS idx_experiences_emotion_intensity
    ON experiences(emotion_intensity);
CREATE INDEX IF NOT EXISTS idx_experiences_likes
    ON experiences(likes DESC);
CREATE INDEX IF NOT EXISTS idx_experiences_views
    ON experiences(views DESC);
CREATE INDEX IF NOT EXISTS idx_experiences_created_at
    ON experiences(created_at DESC);

-- 复合索引：按国家+分类查询
CREATE INDEX IF NOT EXISTS idx_experiences_country_cat
    ON experiences(country, category);

-- user_interactions 查询索引
CREATE INDEX IF NOT EXISTS idx_interactions_user
    ON user_interactions(user_id);
CREATE INDEX IF NOT EXISTS idx_interactions_experience
    ON user_interactions(experience_id);
CREATE INDEX IF NOT EXISTS idx_interactions_user_action
    ON user_interactions(user_id, action_type);
CREATE INDEX IF NOT EXISTS idx_interactions_created
    ON user_interactions(created_at DESC);

-- collections 索引
CREATE INDEX IF NOT EXISTS idx_collections_theme
    ON collections(theme_emotion);
CREATE INDEX IF NOT EXISTS idx_collections_sort
    ON collections(sort_order);

-- collection_experiences 索引
CREATE INDEX IF NOT EXISTS idx_col_exp_collection
    ON collection_experiences(collection_id, sort_order);

-- ============================================================================
-- 触发器：自动更新 experiences.updated_at
-- ============================================================================
CREATE TRIGGER IF NOT EXISTS trg_experiences_updated_at
    AFTER UPDATE ON experiences
    FOR EACH ROW
BEGIN
    UPDATE experiences SET updated_at = datetime('now') WHERE id = NEW.id;
END;

-- ============================================================================
-- 初始数据：情绪标签种子数据
-- ============================================================================
INSERT OR IGNORE INTO emotion_tags (id, name, display_name_cn, emoji, color_hex, intensity, category) VALUES
    ('awe',         'awe',         '敬畏',   '🤯', '#7C3AED', 9,  'intense'),
    ('serenity',    'serenity',    '宁静',   '🧘', '#06B6D4', 2,  'contemplative'),
    ('wonder',      'wonder',      '惊奇',   '✨', '#F59E0B', 7,  'positive'),
    ('excitement',  'excitement',  '兴奋',   '🔥', '#EF4444', 8,  'intense'),
    ('nostalgia',   'nostalgia',   '怀旧',   '🌅', '#F97316', 5,  'contemplative'),
    ('euphoria',    'euphoria',    '狂喜',   '🌈', '#EC4899', 10, 'intense'),
    ('curiosity',   'curiosity',   '好奇',   '🔍', '#8B5CF6', 6,  'positive'),
    ('tranquility', 'tranquility', '安然',   '🌿', '#10B981', 1,  'contemplative'),
    ('thrill',      'thrill',      '战栗',   '⚡', '#F43F5E', 9,  'intense'),
    ('melancholy',  'melancholy',  '惆怅',   '🌧️', '#6B7280', 4,  'contemplative'),
    ('gratitude',   'gratitude',   '感恩',   '🙏', '#14B8A6', 6,  'positive'),
    ('solitude',    'solitude',    '孤独之美','🏔️', '#3B82F6', 3,  'contemplative'),
    ('amazement',   'amazement',   '震撼',   '💥', '#D946EF', 8,  'intense'),
    ('warmth',      'warmth',      '温暖',   '🕯️', '#FBBF24', 4,  'positive'),
    ('mystery',     'mystery',     '神秘',   '🌙', '#6366F1', 7,  'positive');
