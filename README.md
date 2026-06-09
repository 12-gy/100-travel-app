# 100种不可思议旅行

一个轻量级内容展示 Web App MVP，帮助 Z 世代用户发现“不可思议”的旅行体验，通过情绪标签探索世界。

## ✨ 核心功能

- **情绪筛选**：按“敬畏”、“宁静”、“惊奇”等情绪标签浏览体验
- **卡片展示**：毛玻璃风格的体验卡片，包含封面图、标题、地点、情绪标签
- **点赞互动**：点击卡片上的❤️按钮，记录用户的喜爱
- **随机发现**：首页“随机发现”按钮，提供不可预知的探索乐趣

## 🛠 技术选型

- **前端**：React + TailwindCSS + shadcn/ui
- **后端**：Node.js + Express + SQLite
- **测试**：Jest (单元测试) + Playwright (端到端测试)
- **开发环境**：Claude Code + DeepSeek V4 Pro

## 🚀 运行指南

### 1. 启动后端服务

```bash
cd backend
npm install
npm run dev
# 服务运行在 http://localhost:3001