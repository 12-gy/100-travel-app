# Prompt.md - 100种不可思议旅行

## Stage 1: 项目初始化与架构设计
**指令**：创建一个名为“100种不可思议旅行”的轻量级内容展示 Web App MVP。技术栈：前端 React + TailwindCSS + shadcn/ui，后端 Node.js + Express + SQLite。要求使用 Claude Code 的 Superpowers 插件能力，并严格按照 SDD -> DDD -> TDD -> E2E 四个阶段分步推进。现在开始 SDD 阶段。
**备注**：明确告诉 AI 分阶段开发，避免一次性生成全部代码。这是工程化 AI 开发的起点，确保后续每个阶段有明确的输入输出。

## Stage 2: SDD (Schema/Data-Driven Development)
**指令**：基于用户痛点（内容同质化、缺乏情绪共鸣），做数据建模。定义 SQLite 的数据表结构，至少包含 id, title, location, category, emotion_tags, image_url, difficulty_level, likes, created_at。输出 Markdown 格式的 API 接口定义（如 GET /api/experiences）。要求通过 emotion_tags 和 emotion_intensity 字段解决千篇一律的痛点。
**备注**：数据层是项目的根基。通过引入 emotion_tags 作为一等公民字段，支撑前端按“情绪”浏览和筛选内容，直接解决“缺乏情绪共鸣”的痛点。

## Stage 3: DDD (Design-Driven Development)
**指令**：基于 SDD 阶段的数据模型，设计前端 UI。使用 React + TailwindCSS + shadcn/ui 生成毛玻璃风格的卡片组件、情绪标签筛选器、首页瀑布流布局。要求结合 Z 世代审美（明亮、柔和、动态感强），并利用 Superpowers 插件进行色彩心理学分析，生成配套的设计文档。
**备注**：在 DDD 阶段，我引导 AI 生成了额外的色彩心理学分析文档（01-superpowers-color-psychology.md），确保视觉设计不仅有冲击力，还有心理学依据，这是 AI 辅助设计的关键价值。

## Stage 4: TDD (Test-Driven Development)
**指令**：基于 SDD 的数据模型和 DDD 的前端设计，编写后端 API 的单元测试。使用 Jest/Mocha，测试 GET /api/experiences、GET /api/experiences/:id、POST /api/experiences/like/:id 等核心端点。要求测试使用内存数据库，互不干扰，覆盖率达到 100%。测试通过后再实现后端路由逻辑。
**备注**：先写测试再写代码，保证核心逻辑的健壮性和可维护性。最终实现了 30 个测试用例全部 100% 通过，有效避免了后期调试的混乱。

## Stage 5: E2E (End-to-End Testing)
**指令**：编写端到端测试脚本，使用 Playwright 或 Cypress。覆盖完整的用户旅程：打开首页 → 页面加载卡片 → 点击情绪标签筛选卡片 → 点击卡片进入详情页 → 点赞交互。测试通过后，启动前后端服务，确认整个流程闭环。
**备注**：E2E 阶段验证了整个产品从数据到展示再到交互的完整链路。解决了前后端集成时可能出现的接口不一致问题，确保 MVP 可交付。