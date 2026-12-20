# 1999 弹球竞技场 (1999 Ball Arena)

已将原始单文件拆分为静态资源与模块化前端，接入 **Cloudflare Pages Functions + Cloudflare D1** 后台采集传统模式（1v1 / 2v2）胜负数据，并在图鉴页提供中文名 / 全拼 / 拼音首字母搜索。

## 目录结构

```text
├── index.html                 # 页面主骨架
├── css/styles.css             # 复古英伦 Art-Deco 样式 + 图鉴搜索 UI
├── js/
│   ├── roster.js              # 50 位角色档案与头像/立绘路径映射
│   ├── engine.js              # 音频引擎（BGM 切后台自动暂停/退出停止）、全局状态与战斗引擎
│   ├── skills.js              # 物理碰撞、召唤物与全部角色技能
│   ├── renderer.js            # Canvas 竞技场与特效渲染
│   ├── stats.js               # 传统模式胜负静默上报（仅写入 D1，不在前台展示）
│   └── ui.js                  # 路由、选人、图鉴拼音搜索与结算界面
├── assets/
│   ├── audio/bgm.mp3          # 8-bit 背景音乐
│   └── images/
│       ├── cover-poster.jpg   # 首页封面海报
│       ├── avatars/           # 角色与召唤物头像 (55)
│       └── full_art/          # 角色完整立绘 (52)
├── functions/api/
│   └── report.js              # POST /api/report  传统模式单轮胜负上报（去重 + 原子递增）
├── schema.sql                 # Cloudflare D1 建表 SQL
└── wrangler.toml              # Cloudflare Pages / D1 配置
```

## 管理员查看全服胜率排行（仅数据库可见）

胜率排行已从游戏前台和公开接口移除，可在 Cloudflare Dashboard 的 **D1 → `ball-arena-stats` → Console** 中执行以下 SQL 查看：

```sql
-- 综合胜率排行（1v1 + 2v2 传统模式合并）
SELECT
  char_id,
  SUM(wins) AS wins,
  SUM(games) AS games,
  ROUND(100.0 * SUM(wins) / SUM(games), 2) AS win_rate_pct
FROM char_stats
GROUP BY char_id
ORDER BY win_rate_pct DESC, games DESC;

-- 分模式胜率排行（1v1_classic / 2v2_classic）
SELECT
  mode,
  char_id,
  wins,
  games,
  ROUND(100.0 * wins / games, 2) AS win_rate_pct
FROM char_stats
ORDER BY mode ASC, win_rate_pct DESC, games DESC;
```
