# 1999 弹球竞技场 (1999 Ball Arena)

已将原始单文件拆分为静态资源与模块化前端，并集成 **Cloudflare Pages Functions + Cloudflare D1** 实现传统模式（1v1 / 2v2）全服角色胜率统计（蓝红双方出战角色均计入，仅在「图鉴」页展示）。

## 目录结构

```text
├── index.html                 # 页面主骨架
├── css/styles.css             # 复古英伦 Art-Deco 样式 + 图鉴胜率 UI
├── js/
│   ├── roster.js              # 50 位角色档案与头像/立绘路径映射
│   ├── engine.js              # 音频引擎（BGM/SFX）、全局状态、索敌与伤害系统
│   ├── skills.js              # 物理碰撞、召唤物与全部角色技能
│   ├── renderer.js            # Canvas 竞技场与特效渲染
│   ├── stats.js               # 传统模式胜负上报与全服胜率拉取
│   └── ui.js                  # 路由、选人、图鉴全服胜率榜与结算界面
├── assets/
│   ├── audio/bgm.mp3          # 8-bit 背景音乐
│   └── images/
│       ├── cover-poster.jpg   # 首页封面海报
│       ├── avatars/           # 角色与召唤物头像 (55)
│       └── full_art/          # 角色完整立绘 (52)
├── functions/api/
│   ├── report.js              # POST /api/report  传统模式单轮胜负上报（去重 + 原子递增）
│   └── stats.js               # GET  /api/stats   全服角色胜率查询（15s 边缘缓存）
├── schema.sql                 # Cloudflare D1 建表 SQL
└── wrangler.toml              # Cloudflare Pages / D1 配置
```

## 统计口径

- **触发范围**：仅 `1v1_classic`、`2v2_classic` 传统模式；每小轮（Round）分出胜负时上报，平局不计。
- **计入对象**：蓝方（玩家）与红方（人机）所有出战角色均计入胜负（角色 ID 自动去重，避免双生舞伶重复计数）。
- **展示位置**：仅在「图鉴」页展示，支持按「综合传统 / 1v1 传统 / 2v2 传统」筛选，以及按「默认 / 胜率 / 场次」排序。

## 部署与 D1 绑定步骤

1. 在 Cloudflare Dashboard 创建 D1 数据库 `ball-arena-stats`，并在 Console 执行 `schema.sql` 建表。
2. 在 Pages 项目 **`1999-ball-arena` → Settings → Bindings** 添加 D1 绑定：
   - Variable name: `DB`
   - D1 database: `ball-arena-stats`（Production 与 Preview 环境均绑定）
3. 将本仓库推送至连接 Cloudflare Pages 的 GitHub 仓库主分支，Cloudflare Pages 会自动构建并部署静态资源与 `/api/report`、`/api/stats` 接口。
