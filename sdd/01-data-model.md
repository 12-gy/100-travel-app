# SDD Phase — 数据建模文档

> **项目**: 100种不可思议旅行 - 轻量级内容展示 Web App MVP
> **阶段**: Schema/Data-Driven Development
> **版本**: v1.0
> **日期**: 2026-06-09

---

## 一、用户痛点分析 & 建模策略

### 1.1 核心痛点

| 痛点 | 现象 | 数据层应对策略 |
|------|------|---------------|
| **内容同质化** | 旅行平台千篇一律的"必去打卡地"，缺乏新意 | 引入 `category` 细分 + `subcategory` 小众分类，用 `emotion_tags` 替代传统标签体系 |
| **缺乏情绪共鸣** | 列表式展示无法触动用户情感决策 | `emotion_tags` 作为一等公民字段，每条体验绑定多维度情感标签，支撑前端按"情绪"浏览 |
| **个性化不足** | 推荐算法粗糙，无法匹配用户当下心境 | `user.preferred_emotions` + `user_interactions` 埋点，为后续推荐引擎提供数据基础 |
| **发现感弱** | 用户只能被动浏览，缺少"探索"乐趣 | `difficulty_level` + `budget_level` + `best_season` 多维度筛选，随机发现 API |

### 1.2 设计哲学

```
传统旅行平台:  目的地 → 景点列表 → "好看" → 收藏
本产品路径:    情绪动机 → 共鸣体验 → "被触动" → 分享情绪
```

**"不可思议"的三层含义：**
1. **视觉震撼** — 自然奇观、人造奇迹（`category: natural_wonder`）
2. **文化冲击** — 异域仪式、小众传统（`category: cultural_ritual`）
3. **内在触动** — 体验引发的情绪波澜（`emotion_tags` + `emotion_intensity`）

---

## 二、实体关系图 (ERD)

```
┌─────────────────┐       ┌──────────────────────┐
│   emotion_tags  │       │     experiences      │
├─────────────────┤       ├──────────────────────┤
│ id (PK)         │◄──────│ emotion_tags (JSON)  │
│ name            │       │ id (PK)              │
│ display_name_cn │       │ title                │
│ emoji           │       │ slug (UQ)            │
│ color_hex       │       │ location             │
│ intensity       │       │ country              │
│ category        │       │ category             │
└─────────────────┘       │ subcategory          │
                          │ emotion_intensity    │
┌─────────────────┐       │ image_url            │
│   collections   │       │ image_gallery (JSON) │
├─────────────────┤       │ short_description    │
│ id (PK)         │       │ full_description     │
│ title           │       │ difficulty_level     │
│ description     │       │ budget_level         │
│ theme_emotion   │       │ duration_days        │
│ cover_image_url │       │ best_season          │
│ created_at      │       │ latitude             │
└────────┬────────┘       │ longitude            │
         │                │ likes (default 0)    │
         │ N:M            │ shares (default 0)   │
         │                │ views (default 0)    │
┌────────┴────────────────┤ created_at           │
│ collection_experiences  │ updated_at           │
├─────────────────────────┤ status               │
│ collection_id (FK)      │ featured (bool)      │
│ experience_id (FK)      └──────────┬───────────┘
│ sort_order                        │
└────────────────────────────────────┘
                          │
                          │ 1:N
┌─────────────────┐       │
│      users      │  ┌────┴───────────────────┐
├─────────────────┤  │   user_interactions    │
│ id (PK)         │  ├────────────────────────┤
│ nickname        │  │ id (PK)                │
│ avatar_url      │  │ user_id (FK)           │
│ preferred_      │  │ experience_id (FK)     │
│   emotions(JSON)│  │ action_type            │
│ travel_style    │  │ created_at             │
│ created_at      │  └────────────────────────┘
└─────────────────┘
```

---

## 三、实体详细定义

### 3.1 `experiences` — 旅行体验（核心表）

> 每一行代表一个"不可思议"的旅行体验，是整个 App 的内容原子单元。

| 字段 | 类型 | 约束 | 说明 |
|------|------|------|------|
| `id` | TEXT | PK, UUID | 全局唯一标识 |
| `title` | TEXT | NOT NULL | 体验标题（中文） |
| `slug` | TEXT | UNIQUE, NOT NULL | URL 友好标识 |
| `location` | TEXT | NOT NULL | 具体地点名称 |
| `country` | TEXT | NOT NULL | 所属国家/地区 |
| `category` | TEXT | NOT NULL, CHECK | 主分类（见枚举） |
| `subcategory` | TEXT | | 子分类，支持小众标签 |
| `emotion_tags` | TEXT | NOT NULL | JSON 数组，存储 emotion_tag.id |
| `emotion_intensity` | INTEGER | DEFAULT 5, CHECK(1-10) | 情绪强烈程度 1-10 |
| `image_url` | TEXT | NOT NULL | 主展示图 URL |
| `image_gallery` | TEXT | | JSON 数组，图集 URLs |
| `short_description` | TEXT | NOT NULL | 一句话摘要（≤50字） |
| `full_description` | TEXT | | 完整描述（Markdown） |
| `difficulty_level` | TEXT | DEFAULT 'moderate' | 体验难度 |
| `budget_level` | TEXT | DEFAULT 'moderate' | 预算等级 |
| `duration_days` | INTEGER | | 建议体验天数 |
| `best_season` | TEXT | | 最佳季节 |
| `latitude` | REAL | | 纬度坐标 |
| `longitude` | REAL | | 经度坐标 |
| `likes` | INTEGER | DEFAULT 0 | 心动次数 |
| `shares` | INTEGER | DEFAULT 0 | 分享次数 |
| `views` | INTEGER | DEFAULT 0 | 浏览人次 |
| `status` | TEXT | DEFAULT 'published' | published / draft / archived |
| `featured` | INTEGER | DEFAULT 0 | 是否精选 (0/1) |
| `created_at` | TEXT | DEFAULT CURRENT_TIMESTAMP | 创建时间 (ISO 8601) |
| `updated_at` | TEXT | DEFAULT CURRENT_TIMESTAMP | 更新时间 (ISO 8601) |

**Category 枚举：**

| 值 | 中文 | 说明 |
|----|------|------|
| `natural_wonder` | 自然奇观 | 极光、荧光海、火山闪电 |
| `urban_secret` | 城市秘境 | 废弃地铁站、屋顶花园、地下酒吧 |
| `cultural_ritual` | 文化仪式 | 亡灵节、洒红节、极地萨满祭 |
| `extreme_nature` | 极限自然 | 冰潜、火山口徒步、峡谷秋千 |
| `hidden_gem` | 隐世之地 | 未被商业开发的村庄/海滩 |
| `time_capsule` | 时光胶囊 | 百年市集、蒸汽火车、古法工坊 |
| `sensory_feast` | 感官盛宴 | 米其林街头版、香料市场、声音地标 |

**Difficulty Level 枚举：**

| 值 | 中文 | 图标暗示 |
|----|------|----------|
| `easy` | 轻松 | 🟢 无需特殊准备 |
| `moderate` | 适中 | 🟡 需要基本体力 |
| `challenging` | 挑战 | 🟠 需要一定训练 |
| `extreme` | 极限 | 🔴 需要专业准备 |

**Budget Level 枚举：**

| 值 | 中文 | 人均预算参考 |
|----|------|-------------|
| `budget` | 背包客 | < ¥3000 |
| `moderate` | 舒适型 | ¥3000-10000 |
| `luxury` | 奢华型 | ¥10000-30000 |
| `ultra_luxury` | 顶奢 | > ¥30000 |

### 3.2 `emotion_tags` — 情绪标签（情感分类体系）

> **这是解决"缺乏情绪共鸣"痛点的核心设计。** 每一场旅行体验都与特定情绪绑定，用户可按"我现在的心情"来发现内容。

| 字段 | 类型 | 约束 | 说明 |
|------|------|------|------|
| `id` | TEXT | PK | 标签标识，如 'awe', 'serenity' |
| `name` | TEXT | UNIQUE, NOT NULL | 英文名 |
| `display_name_cn` | TEXT | NOT NULL | 中文显示名 |
| `emoji` | TEXT | NOT NULL | 对应 Emoji |
| `color_hex` | TEXT | NOT NULL | 关联色值（前端高亮） |
| `intensity` | INTEGER | CHECK(1-10) | 情绪强度基准值 |
| `category` | TEXT | NOT NULL | 情绪大类 |

**情绪标签预设数据（解决"千篇一律"）：**

```json
[
  { "id": "awe",          "cn": "敬畏",   "emoji": "🤯", "color": "#7C3AED", "intensity": 9,  "category": "intense" },
  { "id": "serenity",     "cn": "宁静",   "emoji": "🧘", "color": "#06B6D4", "intensity": 2,  "category": "contemplative" },
  { "id": "wonder",       "cn": "惊奇",   "emoji": "✨", "color": "#F59E0B", "intensity": 7,  "category": "positive" },
  { "id": "excitement",   "cn": "兴奋",   "emoji": "🔥", "color": "#EF4444", "intensity": 8,  "category": "intense" },
  { "id": "nostalgia",    "cn": "怀旧",   "emoji": "🌅", "color": "#F97316", "intensity": 5,  "category": "contemplative" },
  { "id": "euphoria",     "cn": "狂喜",   "emoji": "🌈", "color": "#EC4899", "intensity": 10, "category": "intense" },
  { "id": "curiosity",    "cn": "好奇",   "emoji": "🔍", "color": "#8B5CF6", "intensity": 6,  "category": "positive" },
  { "id": "tranquility",  "cn": "安然",   "emoji": "🌿", "color": "#10B981", "intensity": 1,  "category": "contemplative" },
  { "id": "thrill",       "cn": "战栗",   "emoji": "⚡", "color": "#F43F5E", "intensity": 9,  "category": "intense" },
  { "id": "melancholy",   "cn": "惆怅",   "emoji": "🌧️", "color": "#6B7280", "intensity": 4,  "category": "contemplative" },
  { "id": "gratitude",    "cn": "感恩",   "emoji": "🙏", "color": "#14B8A6", "intensity": 6,  "category": "positive" },
  { "id": "solitude",     "cn": "孤独之美","emoji": "🏔️", "color": "#3B82F6", "intensity": 3,  "category": "contemplative" },
  { "id": "amazement",    "cn": "震撼",   "emoji": "💥", "color": "#D946EF", "intensity": 8,  "category": "intense" },
  { "id": "warmth",       "cn": "温暖",   "emoji": "🕯️", "color": "#FBBF24", "intensity": 4,  "category": "positive" },
  { "id": "mystery",      "cn": "神秘",   "emoji": "🌙", "color": "#6366F1", "intensity": 7,  "category": "positive" }
]
```

### 3.3 `users` — 用户表

| 字段 | 类型 | 约束 | 说明 |
|------|------|------|------|
| `id` | TEXT | PK, UUID | 用户唯一标识 |
| `nickname` | TEXT | NOT NULL | 昵称 |
| `avatar_url` | TEXT | | 头像 URL |
| `preferred_emotions` | TEXT | | JSON 数组，用户偏好的情绪标签 |
| `travel_style` | TEXT | DEFAULT 'explorer' | 旅行风格 |
| `created_at` | TEXT | DEFAULT CURRENT_TIMESTAMP | 注册时间 |

**Travel Style 枚举：** `explorer`(探索者), `relaxer`(度假者), `thrill_seeker`(冒险家), `culture_hunter`(文化猎人), `foodie`(美食家)

### 3.4 `user_interactions` — 用户交互埋点

| 字段 | 类型 | 约束 | 说明 |
|------|------|------|------|
| `id` | TEXT | PK, UUID | 交互记录 ID |
| `user_id` | TEXT | FK → users.id | 用户 |
| `experience_id` | TEXT | FK → experiences.id | 体验 |
| `action_type` | TEXT | NOT NULL | like / save / share / view / heart |
| `created_at` | TEXT | DEFAULT CURRENT_TIMESTAMP | 交互时间 |

### 3.5 `collections` — 精选合集

| 字段 | 类型 | 约束 | 说明 |
|------|------|------|------|
| `id` | TEXT | PK, UUID | 合集 ID |
| `title` | TEXT | NOT NULL | 合集标题 |
| `slug` | TEXT | UNIQUE, NOT NULL | URL 友好标识 |
| `description` | TEXT | | 合集描述 |
| `theme_emotion` | TEXT | FK → emotion_tags.id | 主题情绪 |
| `cover_image_url` | TEXT | | 封面图 |
| `sort_order` | INTEGER | DEFAULT 0 | 展示顺序 |
| `created_at` | TEXT | DEFAULT CURRENT_TIMESTAMP | 创建时间 |

### 3.6 `collection_experiences` — 合集-体验关联

| 字段 | 类型 | 约束 | 说明 |
|------|------|------|------|
| `collection_id` | TEXT | PK, FK → collections.id | 合集 |
| `experience_id` | TEXT | PK, FK → experiences.id | 体验 |
| `sort_order` | INTEGER | DEFAULT 0 | 合集内排序 |

---

## 四、索引设计

```sql
-- 高频查询索引
CREATE INDEX idx_experiences_category ON experiences(category);
CREATE INDEX idx_experiences_country ON experiences(country);
CREATE INDEX idx_experiences_difficulty ON experiences(difficulty_level);
CREATE INDEX idx_experiences_featured ON experiences(featured);
CREATE INDEX idx_experiences_emotion_intensity ON experiences(emotion_intensity);
CREATE INDEX idx_experiences_likes ON experiences(likes DESC);
CREATE INDEX idx_experiences_created_at ON experiences(created_at DESC);

-- 用户交互索引
CREATE INDEX idx_interactions_user ON user_interactions(user_id);
CREATE INDEX idx_interactions_experience ON user_interactions(experience_id);
CREATE INDEX idx_interactions_action ON user_interactions(user_id, action_type);

-- 合集关联索引
CREATE INDEX idx_collection_exp ON collection_experiences(collection_id, sort_order);
```

---

## 五、数据层如何支撑"不可思议"&"个性化"&"情绪值"

```
┌──────────────────────────────────────────────────────────────┐
│                    数据驱动的体验发现流                         │
├──────────────────────────────────────────────────────────────┤
│                                                              │
│  用户心境         情绪标签匹配          体验呈现              │
│  ─────────       ────────────         ──────────             │
│  "我需要震撼"  →  emotion_tags ∋     → 冰岛极光 (awe,       │
│                   ['awe','thrill']     thrill, intensity:9)   │
│                                                              │
│  "我想安静下"  →  emotion_tags ∋     → 京都苔寺 (serenity,   │
│                   ['serenity',         tranquility,          │
│                    'tranquility']      intensity:2)           │
│                                                              │
│  "来点不一样的" → category IN         → 亡灵节 (cultural_     │
│                   ['hidden_gem',       ritual) +              │
│                    'cultural_ritual']  difficulty:challenging │
│                                                              │
│  个性化推荐     ← user_interactions   → "你可能也会被触动"    │
│                  (协同过滤基础数据)                            │
└──────────────────────────────────────────────────────────────┘
```

**关键设计决策：**

1. **`emotion_tags` 使用 JSON 数组存储** — SQLite 不支持数组类型，JSON 文本存储 + 应用层解析，灵活且不失查询能力（配合 `json_each` 扩展）
2. **`emotion_intensity` 独立于标签** — 同一个 'awe' 情绪在不同体验中强度不同（日出的敬畏 vs 极光的敬畏）
3. **`category` 设计为封闭枚举** — 确保内容结构可控，`subcategory` 作为开放字段支持运营扩展
4. **`difficulty_level` + `budget_level` 双维度** — 不仅按情绪筛选，更按"我可触及"筛选，提升转化
