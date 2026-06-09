/**
 * ============================================================
 * Mock Data — 100种不可思议旅行
 * Aligned with SDD Schema (sdd/02-schema.sql)
 *
 * 12 curated "incredible" experiences across 7 categories,
 * each tagged with rich emotional metadata.
 * ============================================================
 */

// ─── Emotion Tags (15 total, from seed data) ───
export const emotionTags = [
  { id: 'awe',         display_name_cn: '敬畏',   emoji: '🤯', color_hex: '#7C3AED', intensity: 9,  category: 'intense' },
  { id: 'serenity',    display_name_cn: '宁静',   emoji: '🧘', color_hex: '#06B6D4', intensity: 2,  category: 'contemplative' },
  { id: 'wonder',      display_name_cn: '惊奇',   emoji: '✨', color_hex: '#F59E0B', intensity: 7,  category: 'positive' },
  { id: 'excitement',  display_name_cn: '兴奋',   emoji: '🔥', color_hex: '#EF4444', intensity: 8,  category: 'intense' },
  { id: 'nostalgia',   display_name_cn: '怀旧',   emoji: '🌅', color_hex: '#F97316', intensity: 5,  category: 'contemplative' },
  { id: 'euphoria',    display_name_cn: '狂喜',   emoji: '🌈', color_hex: '#EC4899', intensity: 10, category: 'intense' },
  { id: 'curiosity',   display_name_cn: '好奇',   emoji: '🔍', color_hex: '#8B5CF6', intensity: 6,  category: 'positive' },
  { id: 'tranquility', display_name_cn: '安然',   emoji: '🌿', color_hex: '#10B981', intensity: 1,  category: 'contemplative' },
  { id: 'thrill',      display_name_cn: '战栗',   emoji: '⚡', color_hex: '#F43F5E', intensity: 9,  category: 'intense' },
  { id: 'melancholy',  display_name_cn: '惆怅',   emoji: '🌧️', color_hex: '#6B7280', intensity: 4,  category: 'contemplative' },
  { id: 'gratitude',   display_name_cn: '感恩',   emoji: '🙏', color_hex: '#14B8A6', intensity: 6,  category: 'positive' },
  { id: 'solitude',    display_name_cn: '孤独之美', emoji: '🏔️', color_hex: '#3B82F6', intensity: 3,  category: 'contemplative' },
  { id: 'amazement',   display_name_cn: '震撼',   emoji: '💥', color_hex: '#D946EF', intensity: 8,  category: 'intense' },
  { id: 'warmth',      display_name_cn: '温暖',   emoji: '🕯️', color_hex: '#FBBF24', intensity: 4,  category: 'positive' },
  { id: 'mystery',     display_name_cn: '神秘',   emoji: '🌙', color_hex: '#6366F1', intensity: 7,  category: 'positive' },
];

// Helper: lookup emotion tag by id
export const getEmotionTag = (id) => emotionTags.find(t => t.id === id);
export const getEmotionTags = (ids) => ids.map(getEmotionTag).filter(Boolean);

// ─── Category Display Map ───
export const categoryLabels = {
  natural_wonder:  { cn: '自然奇观', icon: '🌋' },
  urban_secret:    { cn: '城市秘境', icon: '🏙️' },
  cultural_ritual: { cn: '文化仪式', icon: '🎭' },
  extreme_nature:  { cn: '极限自然', icon: '🧗' },
  hidden_gem:      { cn: '隐世之地', icon: '💎' },
  time_capsule:    { cn: '时光胶囊', icon: '⏳' },
  sensory_feast:   { cn: '感官盛宴', icon: '👃' },
};

export const difficultyLabels = {
  easy:         { cn: '轻松', color: 'bg-emerald-100 text-emerald-700' },
  moderate:     { cn: '适中', color: 'bg-amber-100 text-amber-700' },
  challenging:  { cn: '挑战', color: 'bg-orange-100 text-orange-700' },
  extreme:      { cn: '极限', color: 'bg-red-100 text-red-700' },
};

export const budgetLabels = {
  budget:       { cn: '背包客',   range: '< ¥3,000' },
  moderate:     { cn: '舒适型',   range: '¥3,000-10,000' },
  luxury:       { cn: '奢华型',   range: '¥10,000-30,000' },
  ultra_luxury: { cn: '顶奢',     range: '> ¥30,000' },
};

// ─── Experiences (12 incredible experiences) ───
export const experiences = [
  {
    id: 'exp_001',
    title: '冰岛蓝冰洞——行走在地球的静脉里',
    slug: 'iceland-blue-ice-cave',
    location: '瓦特纳冰川',
    country: '冰岛',
    category: 'natural_wonder',
    subcategory: '冰川探险',
    emotion_tags: ['awe', 'thrill', 'mystery'],
    emotion_intensity: 9,
    image_url: 'https://images.unsplash.com/photo-1506260408121-e353d40b4e26?w=800&q=80',
    image_gallery: [
      'https://images.unsplash.com/photo-1506260408121-e353d40b4e26?w=1200&q=80',
      'https://images.unsplash.com/photo-1476610182048-b716b6b2a292?w=1200&q=80',
      'https://images.unsplash.com/photo-1509225770125-f71cf0e67dea?w=1200&q=80',
    ],
    short_description: '进入万年蓝冰洞窟，听见冰川的呼吸声。',
    full_description: `## 体验

每年冬季，瓦特纳冰川的融水在冰层下重新冻结，形成转瞬即逝的**蓝冰洞**。当阳光穿透冰层，整个洞穴被一种不真实的蓝色充满——那不是天空的反射，而是冰晶经过数万年的挤压，将所有其他波长的光都过滤掉了。

## 为什么不可思议

向导会带你徒步穿越冰川表面，然后从一个小小的冰洞口钻入地下。洞内的蓝色会随着天气和光线不断变化——阴天时是深邃的钴蓝，晴天时是透亮的电光蓝。你能听见冰川移动的低沉轰鸣声，那是地球在呼吸。

## 实用信息

- **最佳时间**：11月至次年3月
- **装备**：冰爪、头盔由当地提供，需自备防水登山靴
- **温度**：洞内约 -5°C，比洞外暖`,
    difficulty_level: 'challenging',
    budget_level: 'luxury',
    duration_days: 3,
    best_season: 'winter',
    latitude: 64.0167,
    longitude: -16.9667,
    likes: 2847,
    shares: 632,
    views: 15200,
    featured: 1,
    created_at: '2026-01-15T08:00:00Z',
  },
  {
    id: 'exp_002',
    title: '墨西哥亡灵节——与逝者共舞的夜晚',
    slug: 'mexico-dia-de-muertos',
    location: '瓦哈卡市',
    country: '墨西哥',
    category: 'cultural_ritual',
    subcategory: '亡灵节庆典',
    emotion_tags: ['euphoria', 'nostalgia', 'warmth'],
    emotion_intensity: 8,
    image_url: 'https://images.unsplash.com/photo-1604275189986-04489a716e2e?w=800&q=80',
    image_gallery: [
      'https://images.unsplash.com/photo-1604275189986-04489a716e2e?w=1200&q=80',
      'https://images.unsplash.com/photo-1545078515-2e2e5c2d0b33?w=1200&q=80',
      'https://images.unsplash.com/photo-1504196606672-aef5c9cee0c0?w=1200&q=80',
    ],
    short_description: '当整座城市变成金色万寿菊的海洋，死亡不再是终点。',
    full_description: `## 体验

每年 11 月 1-2 日，墨西哥人相信逝去的亲人会回到人间。瓦哈卡的街道铺满**万寿菊花瓣**，家家户户搭建色彩斑斓的祭坛，人们画上骷髅妆，在墓地守夜、歌唱、饮酒。

## 为什么不可思议

这不是一个悲伤的节日。当你看到孩子们在烛光中奔跑、乐队在墓地演奏、陌生人递给你一杯热巧克力——你会第一次感受到，死亡可以被庆祝，记忆可以如此鲜活。凌晨 3 点的墓地里，有人弹着吉他，有人轻轻哭泣，更多的人在微笑。

## 实用信息

- **最佳时间**：10月31日-11月2日
- **必做**：参加一场墓地守夜、品尝亡灵面包`,
    difficulty_level: 'easy',
    budget_level: 'moderate',
    duration_days: 5,
    best_season: 'autumn',
    latitude: 17.0732,
    longitude: -96.7266,
    likes: 4102,
    shares: 1204,
    views: 28000,
    featured: 1,
    created_at: '2025-11-10T14:00:00Z',
  },
  {
    id: 'exp_003',
    title: '日本足利紫藤隧道——走进宫崎骏的调色盘',
    slug: 'japan-ashikaga-wisteria',
    location: '足利花卉公园',
    country: '日本',
    category: 'sensory_feast',
    subcategory: '花海奇观',
    emotion_tags: ['wonder', 'serenity', 'gratitude'],
    emotion_intensity: 7,
    image_url: 'https://images.unsplash.com/photo-1522383225653-ed111181a951?w=800&q=80',
    image_gallery: [
      'https://images.unsplash.com/photo-1522383225653-ed111181a951?w=1200&q=80',
      'https://images.unsplash.com/photo-1490750967868-88aa4f44baee?w=1200&q=80',
    ],
    short_description: '150 年树龄的紫藤瀑布从头顶倾泻，空气是甜的。',
    full_description: `## 体验

足利花卉公园有一株树龄超过 **150 年**的大藤，它的枝条延伸覆盖了整整 1000 平方米。到了 4 月底至 5 月中旬，超过 350 株紫藤同时绽放，形成一条 80 米长的隧道——你走在其中，紫色、粉色、白色的花穗从头顶垂落，最长的花穗可达 1.8 米。

## 为什么不可思议

紫藤的花香在夜晚最浓郁。公园在夜间点灯后，整个隧道变成荧光紫色，花穗在微风中轻轻摇曳，像走进《千与千寻》的某个场景。`,
    difficulty_level: 'easy',
    budget_level: 'budget',
    duration_days: 1,
    best_season: 'spring',
    latitude: 36.3154,
    longitude: 139.5214,
    likes: 5630,
    shares: 2100,
    views: 45000,
    featured: 1,
    created_at: '2026-04-20T06:00:00Z',
  },
  {
    id: 'exp_004',
    title: '土库曼斯坦地狱之门——燃烧了 50 年的火焰坑',
    slug: 'turkmenistan-door-to-hell',
    location: '达尔瓦扎',
    country: '土库曼斯坦',
    category: 'extreme_nature',
    subcategory: '火焰奇观',
    emotion_tags: ['amazement', 'thrill', 'curiosity'],
    emotion_intensity: 9,
    image_url: 'https://images.unsplash.com/photo-1506197603052-3cc9c3a201bd?w=800&q=80',
    image_gallery: [
      'https://images.unsplash.com/photo-1506197603052-3cc9c3a201bd?w=1200&q=80',
      'https://images.unsplash.com/photo-1479920252409-6e3d8e8d4866?w=1200&q=80',
    ],
    short_description: '沙漠中央一个直径 70 米的巨坑，火焰在其中永不停歇。',
    full_description: `## 体验

1971年，苏联地质学家在卡拉库姆沙漠钻探天然气时，地面塌陷形成了一个直径 70 米、深 30 米的巨坑。为了防止有毒气体外泄，他们点燃了坑中的天然气——**这一烧就是 50 多年**。白天它是沙漠中一个冒烟的巨口，夜晚它变成地狱的入口——数百个火舌在坑壁上舞动。

## 为什么不可思议

站在坑边，热浪扑面而来，鼻腔里是硫磺的味道。脚下的大地在微微震动。你盯着火焰发呆，一小时后发现自己还在看——火是没有重复的，每一秒都在变化。`,
    difficulty_level: 'challenging',
    budget_level: 'moderate',
    duration_days: 2,
    best_season: 'all',
    latitude: 40.2526,
    longitude: 58.4396,
    likes: 1890,
    shares: 567,
    views: 12500,
    featured: 0,
    created_at: '2026-02-10T12:00:00Z',
  },
  {
    id: 'exp_005',
    title: '重庆地下核工厂——探访 816 地下核工程',
    slug: 'chongqing-816-nuclear-bunker',
    location: '重庆涪陵',
    country: '中国',
    category: 'urban_secret',
    subcategory: '冷战遗迹',
    emotion_tags: ['mystery', 'melancholy', 'curiosity'],
    emotion_intensity: 7,
    image_url: 'https://images.unsplash.com/photo-1559827291-baf8ef4d328b?w=800&q=80',
    image_gallery: [
      'https://images.unsplash.com/photo-1559827291-baf8ef4d328b?w=1200&q=80',
      'https://images.unsplash.com/photo-1536743939710-9c5eeadd7b46?w=1200&q=80',
    ],
    short_description: '世界最大人工洞体——6 万士兵秘密建造 17 年的地下城市。',
    full_description: `## 体验

重庆涪陵的深山里，藏着一个**世界最大的人工洞体**。1967 至 1984 年间，6 万多名工程兵在绝对保密下挖空了整座山。洞内总面积超过 10 万平方米，有 18 个大型洞室、130 多条通道，甚至可以开进卡车。它原计划容纳一座核反应堆和配套的钚处理工厂——但在完工前夕被废弃。

## 为什么不可思议

走在空无一人的地下街道上，墙上还留着标语，通风管道发出呜咽般的回响。你会忍不住想：如果历史拐了一个弯，这里可能就是人类的最后避难所。`,
    difficulty_level: 'easy',
    budget_level: 'budget',
    duration_days: 1,
    best_season: 'all',
    latitude: 29.5630,
    longitude: 107.4030,
    likes: 1230,
    shares: 345,
    views: 8900,
    featured: 0,
    created_at: '2025-08-15T04:00:00Z',
  },
  {
    id: 'exp_006',
    title: '法罗群岛——北大西洋尽头的孤独草顶屋',
    slug: 'faroe-islands-grass-roofs',
    location: '瑟沃格镇',
    country: '法罗群岛',
    category: 'hidden_gem',
    subcategory: '海岛隐居',
    emotion_tags: ['solitude', 'tranquility', 'awe'],
    emotion_intensity: 5,
    image_url: 'https://images.unsplash.com/photo-1536782376842-5f2d4e75b1dc?w=800&q=80',
    image_gallery: [
      'https://images.unsplash.com/photo-1536782376842-5f2d4e75b1dc?w=1200&q=80',
      'https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?w=1200&q=80',
    ],
    short_description: '在世界的边缘，拥有一座长满青草的屋顶和整片海洋。',
    full_description: `## 体验

法罗群岛是北大西洋上 18 个火山岛的集合，人口只有 5 万，但羊的数量是人的两倍。这里的传统房屋屋顶覆盖着**厚实的草皮**，远看就像大地自然生长出来的。悬崖垂直插入海面 800 米，瀑布被狂风倒吹上天，海鹦在你脚边筑巢。

## 为什么不可思议

这里有一种奇异的安静——没有树，没有车流，只有风声和海浪。你会理解为什么维京人在这里定居了一千多年：这种孤独不是寂寞，是自由。`,
    difficulty_level: 'moderate',
    budget_level: 'moderate',
    duration_days: 7,
    best_season: 'summer',
    latitude: 62.0097,
    longitude: -6.7751,
    likes: 2100,
    shares: 890,
    views: 16200,
    featured: 1,
    created_at: '2026-05-01T09:00:00Z',
  },
  {
    id: 'exp_007',
    title: '印度洒红节——被彩色粉末轰炸的狂欢',
    slug: 'india-holi-festival',
    location: '温达文',
    country: '印度',
    category: 'cultural_ritual',
    subcategory: '色彩狂欢',
    emotion_tags: ['euphoria', 'excitement', 'warmth'],
    emotion_intensity: 10,
    image_url: 'https://images.unsplash.com/photo-1551632811-561732d1e306?w=800&q=80',
    image_gallery: [
      'https://images.unsplash.com/photo-1551632811-561732d1e306?w=1200&q=80',
      'https://images.unsplash.com/photo-1523365280197-f1783db8fe62?w=1200&q=80',
    ],
    short_description: '陌生人朝你扔彩色粉末并大笑——这是祝福，不是攻击。',
    full_description: `## 体验

洒红节（Holi）是印度最狂野的节日——庆祝春天到来、正义战胜邪恶。在温达文（克里希纳的故乡），庆祝持续 16 天。陌生人互扔彩色粉末和水球，街道变成彩虹色的战场，每个人都变成行走的调色盘。

## 为什么不可思议

你会在第一分钟就被全身染成七彩——然后你笑了，你也开始扔。没有人问你从哪里来，没有人在意你的年龄——这一刻你们共享同一种狂喜。`,
    difficulty_level: 'easy',
    budget_level: 'budget',
    duration_days: 3,
    best_season: 'spring',
    latitude: 27.5674,
    longitude: 77.6934,
    likes: 3820,
    shares: 1340,
    views: 31000,
    featured: 1,
    created_at: '2026-03-15T10:00:00Z',
  },
  {
    id: 'exp_008',
    title: '玻利维亚天空之镜——站在宇宙的镜面上',
    slug: 'bolivia-salar-de-uyuni',
    location: '乌尤尼盐沼',
    country: '玻利维亚',
    category: 'natural_wonder',
    subcategory: '盐沼奇观',
    emotion_tags: ['awe', 'serenity', 'wonder'],
    emotion_intensity: 8,
    image_url: 'https://images.unsplash.com/photo-1547471080-7ccb687cea9d?w=800&q=80',
    image_gallery: [
      'https://images.unsplash.com/photo-1547471080-7ccb687cea9d?w=1200&q=80',
      'https://images.unsplash.com/photo-1518717202718-9f8d963a6b5b?w=1200&q=80',
    ],
    short_description: '雨季时，世界最大的盐沼变成一面 10,000 平方公里的镜子。',
    full_description: `## 体验

乌尤尼盐沼是世界上最大的盐滩，面积超过 10,000 平方公里。**雨季（12月-3月）**，一层薄水覆盖在盐壳上，创造出地球上最完美的镜面反射。天与地融为一体，你走在云端之上。

## 为什么不可思议

日落时分，天空从橙色渐变到紫色再到深蓝——盐沼完美复制了这一切。你分不清上下的边界，感觉自己漂浮在宇宙中。当地的仙人掌岛是唯一的参照物，在这面镜子里孤独地站了几千年。`,
    difficulty_level: 'moderate',
    budget_level: 'moderate',
    duration_days: 4,
    best_season: 'summer',
    latitude: -20.1338,
    longitude: -67.4891,
    likes: 6200,
    shares: 2890,
    views: 52000,
    featured: 1,
    created_at: '2026-01-20T15:00:00Z',
  },
  {
    id: 'exp_009',
    title: '摩洛哥舍夫沙万——被涂成蓝色的整座山城',
    slug: 'morocco-chefchaouen-blue-city',
    location: '舍夫沙万',
    country: '摩洛哥',
    category: 'hidden_gem',
    subcategory: '蓝色之城',
    emotion_tags: ['serenity', 'curiosity', 'mystery'],
    emotion_intensity: 6,
    image_url: 'https://images.unsplash.com/photo-1559305289-4c31700ba9cb?w=800&q=80',
    image_gallery: [
      'https://images.unsplash.com/photo-1559305289-4c31700ba9cb?w=1200&q=80',
      'https://images.unsplash.com/photo-1476900164809-a19e8a83c15c?w=1200&q=80',
    ],
    short_description: '每一面墙、每一级台阶、每一个花盆都是蓝色的。',
    full_description: `## 体验

舍夫沙万——摩洛哥里夫山脉中的一座小城，从地面到屋顶**被涂成各种深浅的蓝色**。没有人确切知道为什么：有说是犹太难民带来的传统（蓝色象征天空和上帝），有说是为了防蚊，也有说只是为了好看。

## 为什么不可思议

走在窄窄的蓝色巷子里，阳光从不同角度投射下来，蓝色在不断变化——天蓝、钴蓝、靛蓝、粉蓝。猫在蓝色台阶上睡觉，老人在蓝色门廊下喝茶。这里的时间比外面慢两倍。`,
    difficulty_level: 'easy',
    budget_level: 'budget',
    duration_days: 3,
    best_season: 'all',
    latitude: 35.1688,
    longitude: -5.2636,
    likes: 4900,
    shares: 1670,
    views: 38500,
    featured: 1,
    created_at: '2026-04-05T07:00:00Z',
  },
  {
    id: 'exp_010',
    title: '挪威特罗姆瑟极光——在北极圈追光',
    slug: 'norway-tromso-northern-lights',
    location: '特罗姆瑟',
    country: '挪威',
    category: 'natural_wonder',
    subcategory: '极光追逐',
    emotion_tags: ['awe', 'euphoria', 'gratitude'],
    emotion_intensity: 10,
    image_url: 'https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=800&q=80',
    image_gallery: [
      'https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=1200&q=80',
      'https://images.unsplash.com/photo-1483347756197-71ef80e95f73?w=1200&q=80',
      'https://images.unsplash.com/photo-1579033461380-adb47c3eb2f1?w=1200&q=80',
    ],
    short_description: '绿色光带在头顶舞动，萨米人说那是先祖的灵魂在跳舞。',
    full_description: `## 体验

每年 9 月到次年 3 月，特罗姆瑟是世界上**观赏北极光的最佳地点**之一。你需要离开城市灯光，在零下 20°C 的夜里等待。然后它出现了——起初只是一抹淡淡的绿痕，然后突然像被谁拉开了帷幕，整片天空都在舞动。

## 为什么不可思议

极光不是静止的——它在飘动、旋转、炸裂。有时是翠绿色，有时带一丝紫边，有时变成粉红。你躺在雪地里，哈出的白气融入极光中。有人说看见极光会得到幸福，这不科学，但那一刻你会信。`,
    difficulty_level: 'moderate',
    budget_level: 'luxury',
    duration_days: 4,
    best_season: 'winter',
    latitude: 69.6492,
    longitude: 18.9553,
    likes: 5100,
    shares: 2200,
    views: 42000,
    featured: 1,
    created_at: '2025-12-28T22:00:00Z',
  },
  {
    id: 'exp_011',
    title: '土耳其卡帕多奇亚——在月球表面乘热气球',
    slug: 'turkey-cappadocia-balloons',
    location: '卡帕多奇亚',
    country: '土耳其',
    category: 'time_capsule',
    subcategory: '热气球圣地',
    emotion_tags: ['wonder', 'romance', 'excitement'],
    emotion_intensity: 8,
    image_url: 'https://images.unsplash.com/photo-1641128324972-af321b0f6ed2?w=800&q=80',
    image_gallery: [
      'https://images.unsplash.com/photo-1641128324972-af321b0f6ed2?w=1200&q=80',
      'https://images.unsplash.com/photo-1524230572899-a752b3835840?w=1200&q=80',
    ],
    short_description: '每天日出，150 只热气球同时升空，掠过千年洞穴教堂。',
    full_description: `## 体验

卡帕多奇亚拥有地球上最像月球的地貌——火山凝灰岩被侵蚀成奇形怪状的"仙人烟囱"。公元 4 世纪，基督徒在这些岩柱中凿出地下城市和洞穴教堂，最深达地下 85 米，可容纳 20,000 人。

## 为什么不可思议

清晨 5 点醒来，150 只热气球在你眼前缓缓充气、立起、升空。你飘过玫瑰谷，脚下是千年前的洞穴壁画，远处是雪白的雪山。热气球驾驶员会告诉你——"在地球上，只有这里能看到这一切。"`,
    difficulty_level: 'easy',
    budget_level: 'moderate',
    duration_days: 3,
    best_season: 'all',
    latitude: 38.6431,
    longitude: 34.8283,
    likes: 4800,
    shares: 1560,
    views: 36000,
    featured: 1,
    created_at: '2026-04-30T05:00:00Z',
  },
  {
    id: 'exp_012',
    title: '新西兰萤火虫洞穴——地下的银河',
    slug: 'new-zealand-glowworm-caves',
    location: '怀托摩',
    country: '新西兰',
    category: 'sensory_feast',
    subcategory: '萤火虫洞',
    emotion_tags: ['wonder', 'mystery', 'tranquility'],
    emotion_intensity: 7,
    image_url: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=80',
    image_gallery: [
      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200&q=80',
      'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1200&q=80',
    ],
    short_description: '乘船漂入黑暗洞穴，头顶是比星空更密集的蓝色光点。',
    full_description: `## 体验

怀托摩洞穴群形成于 3000 万年前的海底。今天，这里是**新西兰特有萤火虫**（Arachnocampa luminosa）的家园。你乘一艘小船，在绝对的黑暗中漂行，然后抬头——洞顶密密麻麻的蓝色光点，比地球上任何一片星空都更密集。

## 为什么不可思议

这些萤火虫的幼虫吐出黏丝，用生物荧光吸引飞虫。在完全寂静的洞穴里，你能听见水滴的回声和自己心跳的声音。那些蓝光微微闪烁，像在呼吸。`,
    difficulty_level: 'easy',
    budget_level: 'moderate',
    duration_days: 2,
    best_season: 'all',
    latitude: -38.2605,
    longitude: 175.1134,
    likes: 3400,
    shares: 980,
    views: 27500,
    featured: 0,
    created_at: '2026-02-28T03:00:00Z',
  },
];

// ─── Collections ───
export const collections = [
  {
    id: 'col_001',
    title: '那些让你起鸡皮疙瘩的瞬间',
    slug: 'goosebumps-moments',
    description: '精选 6 个会让你不由自主屏住呼吸的旅行体验——准备好被震撼。',
    theme_emotion: 'awe',
    cover_image_url: 'https://images.unsplash.com/photo-1506197603052-3cc9c3a201bd?w=600&q=80',
    experience_ids: ['exp_001', 'exp_004', 'exp_008', 'exp_010', 'exp_011', 'exp_012'],
    created_at: '2026-03-20T10:00:00Z',
  },
  {
    id: 'col_002',
    title: '想立刻辞职去的地方',
    slug: 'quit-your-job-and-go',
    description: '这些地方不会解决你的烦恼，但它们会让你意识到烦恼有多小。',
    theme_emotion: 'solitude',
    cover_image_url: 'https://images.unsplash.com/photo-1536782376842-5f2d4e75b1dc?w=600&q=80',
    experience_ids: ['exp_006', 'exp_009', 'exp_005', 'exp_004'],
    created_at: '2026-04-01T08:00:00Z',
  },
  {
    id: 'col_003',
    title: '彩色就是最好的治愈',
    slug: 'color-is-therapy',
    description: '从洒红节的彩虹到紫藤隧道，让色彩洗刷你的感官。',
    theme_emotion: 'euphoria',
    cover_image_url: 'https://images.unsplash.com/photo-1551632811-561732d1e306?w=600&q=80',
    experience_ids: ['exp_003', 'exp_007', 'exp_009', 'exp_011'],
    created_at: '2026-05-12T14:00:00Z',
  },
  {
    id: 'col_004',
    title: '一个人也要去的旅行',
    slug: 'solo-travel-essentials',
    description: '孤独不是目的，与自己对谈才是。这些地方适合一个人出发。',
    theme_emotion: 'solitude',
    cover_image_url: 'https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?w=600&q=80',
    experience_ids: ['exp_005', 'exp_006', 'exp_008', 'exp_010', 'exp_012'],
    created_at: '2026-06-01T12:00:00Z',
  },
];

// ─── Helper: Get full collection data with embedded experiences ───
export const getCollectionWithExperiences = (collectionId) => {
  const col = collections.find(c => c.id === collectionId);
  if (!col) return null;
  return {
    ...col,
    theme_emotion_tag: col.theme_emotion ? getEmotionTag(col.theme_emotion) : null,
    experiences: col.experience_ids.map(id => experiences.find(e => e.id === id)).filter(Boolean),
  };
};
