-- Rules of Engagement prayer portal: email list and messages.
CREATE TABLE IF NOT EXISTS roe_subscribers (
  email TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  source TEXT,
  subscribed INTEGER NOT NULL DEFAULT 1,
  first_seen TEXT NOT NULL,
  last_seen TEXT NOT NULL,
  visits INTEGER NOT NULL DEFAULT 1
);
CREATE TABLE IF NOT EXISTS roe_messages (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  kind TEXT,
  message TEXT NOT NULL,
  created_at TEXT NOT NULL
);
