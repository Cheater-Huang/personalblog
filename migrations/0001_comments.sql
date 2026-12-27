CREATE TABLE IF NOT EXISTS comments (
  id TEXT PRIMARY KEY,
  page TEXT NOT NULL,
  nickname TEXT NOT NULL,
  content TEXT NOT NULL,
  created_at TEXT NOT NULL,
  parent_id TEXT REFERENCES comments(id)
);
CREATE INDEX IF NOT EXISTS comments_by_page ON comments(page,created_at);
