-- 90-Day Accelerated Launch Cohort: paid members, signed agreements and private settings.
CREATE TABLE IF NOT EXISTS al_enrollments (
  email TEXT PRIMARY KEY,
  name TEXT,
  plan TEXT,
  amount TEXT,
  session_id TEXT,
  paid_at TEXT,
  active INTEGER NOT NULL DEFAULT 1,
  last_signin TEXT
);
CREATE TABLE IF NOT EXISTS al_agreements (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  email TEXT NOT NULL,
  name TEXT NOT NULL,
  signature TEXT NOT NULL,
  plan TEXT,
  terms_version TEXT,
  signed_date TEXT,
  ip TEXT,
  user_agent TEXT,
  signed_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS al_agreements_email ON al_agreements (email);
-- Private values (cookie_secret, enroll_key). Set directly in D1, never in this repository.
CREATE TABLE IF NOT EXISTS al_config (
  key TEXT PRIMARY KEY,
  value TEXT NOT NULL
);
