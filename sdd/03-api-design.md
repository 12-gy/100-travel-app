# SDD Phase — API 接口定义

> **Base URL**: `/api/v1`
> **Format**: JSON (Request & Response)
> **Encoding**: UTF-8
> **Date**: 2026-06-09

---

## 一、通用规范

### 1.1 响应信封

所有 API 响应统一包裹在 `envelope` 结构中：

```json
{
  "success": true,
  "data": { ... },
  "meta": {
    "page": 1,
    "page_size": 20,
    "total": 142,
    "total_pages": 8
  },
  "error": null
}
```

错误响应：

```json
{
  "success": false,
  "data": null,
  "meta": null,
  "error": {
    "code": "NOT_FOUND",
    "message": "体验不存在"
  }
}
```

### 1.2 分页规范

| 参数 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `page` | integer | 1 | 页码（1-indexed） |
| `page_size` | integer | 20 | 每页条数（max 100） |

### 1.3 HTTP 状态码

| 状态码 | 场景 |
|--------|------|
| 200 | 请求成功 |
| 201 | 资源创建成功 |
| 400 | 参数校验失败 |
| 404 | 资源不存在 |
| 500 | 服务器内部错误 |

---

## 二、体验接口 (Experiences)

### 2.1 获取体验列表

> **核心接口**：支持多维度筛选，解决"千篇一律"——用户按情绪、难度、预算自由组合查询

```
GET /api/v1/experiences
```

**查询参数：**

| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| `page` | integer | 否 | 页码，默认 1 |
| `page_size` | integer | 否 | 每页条数，默认 20 |
| `category` | string | 否 | 分类筛选，支持逗号分隔多项 |
| `emotion` | string | 否 | 情绪标签筛选（emotion_tag.id），多项逗号分隔 |
| `difficulty` | string | 否 | 难度筛选 |
| `budget` | string | 否 | 预算筛选 |
| `country` | string | 否 | 国家筛选 |
| `season` | string | 否 | 最佳季节筛选 |
| `featured` | integer | 否 | 仅看精选 (1) |
| `sort` | string | 否 | 排序字段：`likes`, `views`, `emotion_intensity`, `created_at`，默认 `created_at` |
| `order` | string | 否 | `asc` / `desc`，默认 `desc` |
| `search` | string | 否 | 标题/地点/描述关键词搜索 |

**请求示例：**

```
GET /api/v1/experiences?emotion=awe,thrill&difficulty=challenging&sort=likes&page=1&page_size=12
```

**响应示例：**

```json
{
  "success": true,
  "data": [
    {
      "id": "exp_001",
      "title": "冰岛蓝冰洞——行走在地球的静脉里",
      "slug": "iceland-blue-ice-cave",
      "location": "瓦特纳冰川",
      "country": "冰岛",
      "category": "natural_wonder",
      "subcategory": "冰川探险",
      "emotion_tags": [
        { "id": "awe", "display_name_cn": "敬畏", "emoji": "🤯", "color_hex": "#7C3AED" },
        { "id": "thrill", "display_name_cn": "战栗", "emoji": "⚡", "color_hex": "#F43F5E" }
      ],
      "emotion_intensity": 9,
      "image_url": "https://cdn.example.com/images/ice-cave.jpg",
      "short_description": "进入万年蓝冰洞窟，听见冰川的呼吸声",
      "difficulty_level": "challenging",
      "budget_level": "luxury",
      "duration_days": 3,
      "best_season": "winter",
      "likes": 2847,
      "shares": 632,
      "views": 15200,
      "featured": 1,
      "created_at": "2026-01-15T08:00:00Z"
    }
  ],
  "meta": {
    "page": 1,
    "page_size": 12,
    "total": 47,
    "total_pages": 4
  },
  "error": null
}
```

---

### 2.2 获取体验详情

```
GET /api/v1/experiences/:id
```

**路径参数：**

| 参数 | 类型 | 说明 |
|------|------|------|
| `id` | string | 体验 ID 或 slug |

**响应示例：**

```json
{
  "success": true,
  "data": {
    "id": "exp_001",
    "title": "冰岛蓝冰洞——行走在地球的静脉里",
    "slug": "iceland-blue-ice-cave",
    "location": "瓦特纳冰川",
    "country": "冰岛",
    "category": "natural_wonder",
    "subcategory": "冰川探险",
    "emotion_tags": [
      { "id": "awe", "display_name_cn": "敬畏", "emoji": "🤯", "color_hex": "#7C3AED" },
      { "id": "thrill", "display_name_cn": "战栗", "emoji": "⚡", "color_hex": "#F43F5E" }
    ],
    "emotion_intensity": 9,
    "image_url": "https://cdn.example.com/images/ice-cave.jpg",
    "image_gallery": [
      "https://cdn.example.com/images/ice-cave-1.jpg",
      "https://cdn.example.com/images/ice-cave-2.jpg",
      "https://cdn.example.com/images/ice-cave-3.jpg"
    ],
    "short_description": "进入万年蓝冰洞窟，听见冰川的呼吸声",
    "full_description": "## 体验\n\n每年冬季，瓦特纳冰川下形成转瞬即逝的蓝冰洞...\n\n## 为什么不可思议\n\n这里的蓝色不是天空的反射，而是...",
    "difficulty_level": "challenging",
    "budget_level": "luxury",
    "duration_days": 3,
    "best_season": "winter",
    "latitude": 64.0167,
    "longitude": -16.9667,
    "likes": 2847,
    "shares": 632,
    "views": 15201,
    "featured": 1,
    "created_at": "2026-01-15T08:00:00Z",
    "updated_at": "2026-06-01T12:30:00Z",
    "related_experiences": [
      {
        "id": "exp_042",
        "title": "阿拉斯加冰河皮划艇",
        "image_url": "https://cdn.example.com/images/alaska-kayak.jpg",
        "emotion_tags": [{ "id": "thrill", "display_name_cn": "战栗", "emoji": "⚡" }],
        "likes": 1203
      }
    ]
  },
  "meta": null,
  "error": null
}
```

---

### 2.3 随机发现

> **解决"发现感弱"痛点**：用户无需主动筛选，一键开启"情绪盲盒"

```
GET /api/v1/experiences/random
```

**查询参数：**

| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| `count` | integer | 否 | 返回条数，默认 1（max 10） |
| `emotion` | string | 否 | 限定情绪范围 |
| `difficulty` | string | 否 | 限定难度范围 |
| `exclude` | string | 否 | 排除的体验 ID，逗号分隔 |

**响应示例：**

```json
{
  "success": true,
  "data": {
    "id": "exp_073",
    "title": "墨西哥亡灵节——与逝者共舞的夜晚",
    "image_url": "https://cdn.example.com/images/dia-muertos.jpg",
    "emotion_tags": [
      { "id": "euphoria", "display_name_cn": "狂喜", "emoji": "🌈" },
      { "id": "nostalgia", "display_name_cn": "怀旧", "emoji": "🌅" }
    ],
    "emotion_intensity": 8,
    "short_description": "当整个城市变成金色万寿菊的海洋，死亡不再是终点",
    "category": "cultural_ritual"
  },
  "meta": null,
  "error": null
}
```

---

### 2.4 按情绪浏览

> **"情绪标签"是一等公民**：前端情绪轮盘 / 情绪色卡的核心数据源

```
GET /api/v1/experiences/by-emotion/:emotion_id
```

**路径参数：**

| 参数 | 类型 | 说明 |
|------|------|------|
| `emotion_id` | string | 情绪标签 ID，如 `awe`, `serenity` |

**查询参数：** 同 [2.1 获取体验列表](#21-获取体验列表) 的筛选参数

---

## 三、情绪标签接口 (Emotion Tags)

### 3.1 获取所有情绪标签

```
GET /api/v1/emotion-tags
```

**响应示例：**

```json
{
  "success": true,
  "data": [
    {
      "id": "awe",
      "name": "awe",
      "display_name_cn": "敬畏",
      "emoji": "🤯",
      "color_hex": "#7C3AED",
      "intensity": 9,
      "category": "intense",
      "experience_count": 23
    }
  ],
  "meta": { "total": 15 },
  "error": null
}
```

### 3.2 获取热门情绪（按关联体验数排序）

```
GET /api/v1/emotion-tags/popular
```

| 参数 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `limit` | integer | 8 | 返回数量 |

---

## 四、精选合集接口 (Collections)

### 4.1 获取合集列表

```
GET /api/v1/collections
```

| 参数 | 类型 | 说明 |
|------|------|------|
| `emotion` | string | 按主题情绪筛选 |
| `page` / `page_size` | integer | 分页 |

**响应示例：**

```json
{
  "success": true,
  "data": [
    {
      "id": "col_001",
      "title": "那些让你起鸡皮疙瘩的瞬间",
      "slug": "goosebumps-moments",
      "description": "精选 10 个会让你不由自主屏住呼吸的旅行体验",
      "theme_emotion": {
        "id": "awe",
        "display_name_cn": "敬畏",
        "emoji": "🤯",
        "color_hex": "#7C3AED"
      },
      "cover_image_url": "https://cdn.example.com/collections/goosebumps.jpg",
      "experience_count": 10,
      "created_at": "2026-03-20T10:00:00Z"
    }
  ],
  "meta": { "page": 1, "page_size": 10, "total": 8, "total_pages": 1 },
  "error": null
}
```

### 4.2 获取合集详情（含体验列表）

```
GET /api/v1/collections/:id
```

---

## 五、用户接口 (Users)

### 5.1 创建/注册用户

```
POST /api/v1/users
```

**请求体：**

```json
{
  "nickname": "旅行青蛙",
  "preferred_emotions": ["awe", "curiosity", "serenity"],
  "travel_style": "explorer"
}
```

### 5.2 获取个性化推荐

> **"个性化"的落脚点**：基于用户偏好情绪 + 历史交互的简单推荐

```
GET /api/v1/users/:id/recommendations
```

| 参数 | 类型 | 说明 |
|------|------|------|
| `strategy` | string | `emotion_match`(默认) / `collaborative` / `surprise_me` |
| `limit` | integer | 返回条数，默认 10 |

**策略说明：**

| 策略 | 逻辑 |
|------|------|
| `emotion_match` | 匹配用户 `preferred_emotions` + 未浏览过 + 按热度排序 |
| `collaborative` | 找到相似用户喜欢的体验（预留，MVP 阶段降级为 `emotion_match`） |
| `surprise_me` | 随机选择用户偏好情绪以外的高分体验，制造"意外发现" |

---

## 六、交互接口 (Interactions)

### 6.1 记录用户交互

```
POST /api/v1/interactions
```

**请求体：**

```json
{
  "user_id": "usr_001",
  "experience_id": "exp_001",
  "action_type": "like"
}
```

**`action_type` 枚举：**

| 值 | 说明 | 后端副作用 |
|----|------|-----------|
| `view` | 浏览 | `experiences.views + 1` |
| `like` | 心动 | `experiences.likes + 1` |
| `save` | 收藏 | 写入收藏夹 |
| `share` | 分享 | `experiences.shares + 1` |
| `heart` | 超喜欢 | `experiences.likes + 2`（双倍权重） |

### 6.2 获取用户交互历史

```
GET /api/v1/users/:id/interactions
```

| 参数 | 类型 | 说明 |
|------|------|------|
| `action_type` | string | 筛选交互类型 |
| `page` / `page_size` | integer | 分页 |

---

## 七、接口全景图

```
                         ┌──────────────────────┐
                         │    API Gateway        │
                         │    /api/v1/*          │
                         └──────┬───────────────┘
                                │
        ┌───────────────────────┼───────────────────────────┐
        │                       │                           │
   ┌────▼────┐           ┌──────▼──────┐           ┌───────▼───────┐
   │ 体验模块 │           │   情绪模块   │           │  用户&交互模块 │
   ├─────────┤           ├─────────────┤           ├───────────────┤
   │ GET /experiences    │ GET /emotion-tags       │ POST /users           │
   │   ?emotion=awe      │ GET /emotion-tags       │ GET /users/:id/recommendations
   │   &category=...     │   /popular              │ POST /interactions     │
   │   &difficulty=...   │                         │ GET /users/:id/interactions
   │   &sort=likes       │                         │
   │ GET /experiences/:id│                         └───────────────────────┘
   │ GET /experiences    │
   │   /random           │         ┌────────────────┐
   │ GET /experiences    │         │   合集模块      │
   │   /by-emotion/:eid  │         ├────────────────┤
   └─────────────────────┘         │ GET /collections│
                                   │ GET /collections│
                                   │   /:id          │
                                   └────────────────┘
```

---

## 八、前端数据消费场景映射

| 前端场景 | 调用的 API | 情绪值体现 |
|----------|-----------|-----------|
| **首页情绪轮盘** | `GET /emotion-tags` | 15 种情绪按强度排列成轮盘，点击进入对应体验流 |
| **情绪筛选流** | `GET /experiences/by-emotion/:eid` | 标题色随 `color_hex` 变化，emoji 作为视觉锚点 |
| **"今天感觉如何"** | `GET /experiences/random?emotion=<用户选择>` | 情绪盲盒——用户选心境，返回随机体验 |
| **精选合集卡片** | `GET /collections` | 合集以情绪主题分组，"让人起鸡皮疙瘩" / "想立刻辞职去" |
| **体验详情页** | `GET /experiences/:id` | 情绪标签高亮、关联推荐、难度/预算可视化 |
| **个性化推荐流** | `GET /users/:id/recommendations` | 基于用户偏好情绪的"为你心动"列表 |

---

## 九、错误码定义

| 错误码 | HTTP 状态 | 说明 |
|--------|-----------|------|
| `INVALID_PARAMS` | 400 | 请求参数不合法 |
| `NOT_FOUND` | 404 | 资源不存在 |
| `EXPERIENCE_NOT_FOUND` | 404 | 指定体验不存在 |
| `EMOTION_TAG_NOT_FOUND` | 404 | 指定情绪标签不存在 |
| `USER_NOT_FOUND` | 404 | 指定用户不存在 |
| `COLLECTION_NOT_FOUND` | 404 | 指定合集不存在 |
| `DUPLICATE_INTERACTION` | 400 | 重复的交互记录 |
| `INTERNAL_ERROR` | 500 | 服务器内部错误 |

---

> **下一阶段预告 (DDD)**：基于以上 Schema 和 API 定义，进入 **Domain-Driven Design** —— 设计服务层、Repository 层、以及前后端项目骨架结构。
