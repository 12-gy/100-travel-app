# SDD 阶段 — 交付物清单

| 文件 | 说明 | 行数 |
|------|------|------|
| `01-data-model.md` | 完整数据建模文档：痛点分析、ERD、实体定义、设计决策 | ~350 行 |
| `02-schema.sql` | SQLite DDL：6 张表 + 15 条情绪种子数据 + 索引 + 触发器 | ~200 行 |
| `03-api-design.md` | RESTful API 接口定义：10 个端点 + 错误码 + 前端消费映射 | ~350 行 |

## 核心设计决策

- **情绪标签 (emotion_tags) 作为一等公民** — 15 种情绪构成完整分类体系
- **7 大体验分类** — 从 natural_wonder 到 sensory_feast，打破"千篇一律"
- **双维度筛选** — difficulty_level + budget_level 支撑"我可触及"决策
- **JSON 存储 emotion_tags** — 平衡灵活性与 SQLite 约束
- **user_interactions 埋点** — 为后续推荐引擎积累数据基础
- **随机发现 API** — 解决"发现感弱"痛点，情绪盲盒模式
