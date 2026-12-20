-- 1999 弹球竞技场：传统模式全服角色胜率统计（蓝红双方出战角色均计入）

CREATE TABLE IF NOT EXISTS char_stats (
  mode       TEXT NOT NULL,          -- '1v1_classic' | '2v2_classic'
  char_id    TEXT NOT NULL,          -- 角色 ID（CHAR_MAP 中的合法 ID）
  games      INTEGER NOT NULL DEFAULT 0,
  wins       INTEGER NOT NULL DEFAULT 0,
  updated_at INTEGER NOT NULL DEFAULT (unixepoch()),
  PRIMARY KEY (mode, char_id)
);

-- 单轮去重表，防止前端重试或重复提交导致重复计数
CREATE TABLE IF NOT EXISTS reported_rounds (
  round_id   TEXT PRIMARY KEY,
  mode       TEXT NOT NULL,
  created_at INTEGER NOT NULL DEFAULT (unixepoch())
);

CREATE INDEX IF NOT EXISTS idx_reported_rounds_created_at
  ON reported_rounds (created_at);
