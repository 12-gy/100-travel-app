# DDD 阶段 — 交付物清单

| 文件 | 说明 |
|------|------|
| `01-superpowers-color-psychology.md` | Superpowers 展示：色彩心理学分析 + Z世代审美决策依据 |
| `../sdd/*` → `../frontend/src/data/mockData.js` | 基于 SDD Schema 的 12 条体验 + 15 情绪 + 4 合集 mock 数据 |

## 前端项目结构

```
frontend/
├── index.html                          # Vite 入口 (lang=zh-CN)
├── tailwind.config.js                  # 自定义 emotion 色板 + 动画关键帧
├── src/
│   ├── index.css                       # Tailwind 指令 + glass-card/emotion-pill 组件类
│   ├── App.jsx                         # React Router 路由配置
│   ├── main.jsx                        # Vite 挂载入口
│   ├── data/
│   │   └── mockData.js                 # Mock 数据 (对齐 SDD schema)
│   ├── components/
│   │   ├── EmotionPill.jsx             # 情绪标签药丸 (原子组件)
│   │   ├── ExperienceCard.jsx          # 体验卡片 (毛玻璃 + 心动动画)
│   │   ├── FilterBar.jsx               # 横向滚动情绪筛选栏
│   │   └── Layout.jsx                  # App 壳 (Header + Footer)
│   └── pages/
│       ├── HomePage.jsx                # 首页 (Hero + Filter + 网格)
│       └── ExperienceDetail.jsx        # 详情页 (Hero 图 + Markdown + 画廊)
```

## 技术栈

- **构建**: Vite 9 + React 19
- **样式**: TailwindCSS 3 + 自定义 emotion 色板
- **路由**: react-router-dom 7
- **图标**: lucide-react
- **工具**: class-variance-authority, clsx, tailwind-merge

## 运行方式

```bash
cd frontend
npm install
npm run dev
```

## 设计原则 (Z-Gen 审美)

- 🫧 **Glassmorphism** — 毛玻璃卡片，通透轻盈
- 🎨 **Soft-Bold** — 高饱和色彩低不透明度呈现
- 😍 **Emoji-Native** — emoji 作为主要视觉锚点
- ✨ **Micro-Delight** — 心跳动画、交错入场、抬升悬停
- 🔘 **Rounded Everything** — 圆角 = 友好/非正式/可接近
- 🧘 **Low Cognitive Load** — 最少导航、心理安全网、"全部"默认选项
