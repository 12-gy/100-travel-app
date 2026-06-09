# TDD 阶段 — 交付物清单

| 文件 | 说明 |
|------|------|
| `01-superpowers-boundary-analysis.md` | Superpowers 展示：API 边界条件全景分析 + 攻击面矩阵 + 测试覆盖统计 |

## 后端项目结构

```
backend/
├── package.json                # Express + sql.js + Jest + supertest
├── jest.config.cjs             # Jest ESM 配置
├── src/
│   ├── server.js               # 生产服务器入口 (port 3001)
│   ├── app.js                  # Express app 工厂 (createApp(db))
│   ├── db/
│   │   ├── connection.js       # sql.js 连接层 (内存/文件双模式)
│   │   ├── helpers.js          # dbAll/dbGet/dbRun 查询助手
│   │   ├── init_db.js          # 数据库初始化 + 种子数据脚本
│   │   └── travel.db           # SQLite 数据库文件
│   ├── routes/
│   │   ├── experiences.js      # 体验路由 (GET list, GET :id, POST like/:id)
│   │   └── emotionTags.js      # 情绪标签路由 (GET list, GET popular)
│   └── controllers/
│       ├── experiencesController.js
│       └── emotionTagsController.js
└── tests/
    ├── setup.js                 # 测试环境: 内存 SQLite + Schema + 种子数据
    ├── experiences.test.js      # 19 个测试 (列表+详情+点赞)
    └── emotionTags.test.js      # 11 个测试 (列表+热门)
```

## 技术栈

- **Web 框架**: Express 4
- **数据库**: sql.js (SQLite WASM, 零原生依赖)
- **测试框架**: Jest 29 + supertest 7
- **工具**: cors, uuid

## 运行方式

```bash
cd backend
npm install
npm run db:init       # 初始化数据库 + 种子数据
npm run dev           # 启动 API 服务 (http://localhost:3001)
npm test              # 运行测试 (30 tests)
```

## API 端点

| 方法 | 路径 | 说明 |
|------|------|------|
| GET | `/api/v1/experiences` | 列表查询 (分页/情绪/分类/难度/排序) |
| GET | `/api/v1/experiences/:id` | 详情查询 (ID 或 slug) |
| POST | `/api/v1/experiences/like/:id` | 点赞 (likes + 1) |
| GET | `/api/v1/emotion-tags` | 所有情绪标签 |
| GET | `/api/v1/emotion-tags/popular` | 热门标签 (按体验数排序) |
| GET | `/api/health` | 健康检查 |

## 测试结果

```
Test Suites: 2 passed, 2 total
Tests:       30 passed, 30 total
```

### 测试覆盖矩阵

- ✅ 列表查询 (11 tests): 正常 + 分页 + 情绪筛选 + 分类筛选 + 难度筛选 + 排序 + 组合筛选 + page_size上限 + page=0防御
- ✅ 详情查询 (4 tests): 有效ID/200 + 不存在/404 + 空ID/404 + SQLi注入防护
- ✅ 点赞功能 (4 tests): +1增量 + 持久化验证 + 404 + 多次点赞
- ✅ 情绪标签 (7 tests): 列表 + 字段完整性 + 格式约束 + 数据验证
- ✅ 热门标签 (4 tests): 列表 + experience_count + limit + limit=0边界
