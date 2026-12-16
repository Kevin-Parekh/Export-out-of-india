-- Export Out of India: Cloudflare D1 schema
-- Apply:  npx wrangler d1 execute eoi-db --remote --file=./schema.sql
-- (use --local for local testing)

DROP TABLE IF EXISTS rate_limits;
DROP TABLE IF EXISTS enquiries;
DROP TABLE IF EXISTS plan_requests;
DROP TABLE IF EXISTS plans;
DROP TABLE IF EXISTS sessions;
DROP TABLE IF EXISTS users;

CREATE TABLE users (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  email         TEXT NOT NULL UNIQUE COLLATE NOCASE,
  name          TEXT NOT NULL,
  phone         TEXT,
  company       TEXT,
  segment       TEXT,                       -- d2c | small_exporter | other
  password_hash TEXT NOT NULL,
  is_admin      INTEGER NOT NULL DEFAULT 0,
  created_at    INTEGER NOT NULL
);

CREATE TABLE sessions (
  token_hash TEXT PRIMARY KEY,              -- sha256 of the cookie token
  user_id    INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  expires_at INTEGER NOT NULL,
  created_at INTEGER NOT NULL
);
CREATE INDEX idx_sessions_user ON sessions(user_id);
CREATE INDEX idx_sessions_exp ON sessions(expires_at);

-- Prices live only here and are returned by /api/plans to signed in users.
CREATE TABLE plans (
  id          TEXT PRIMARY KEY,
  name        TEXT NOT NULL,
  tagline     TEXT NOT NULL,
  price_inr   INTEGER NOT NULL,             -- whole rupees, excluding GST
  billing     TEXT NOT NULL,                -- one_time | monthly
  price_note  TEXT NOT NULL,                -- shown next to the price
  features    TEXT NOT NULL,                -- JSON array of strings
  fine_print  TEXT,
  sort_order  INTEGER NOT NULL DEFAULT 0,
  active      INTEGER NOT NULL DEFAULT 1
);

CREATE TABLE plan_requests (
  id         INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id    INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  plan_id    TEXT NOT NULL REFERENCES plans(id),
  note       TEXT,
  status     TEXT NOT NULL DEFAULT 'requested',   -- requested | contacted | active | closed | declined
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL
);
CREATE INDEX idx_pr_user ON plan_requests(user_id);
CREATE INDEX idx_pr_status ON plan_requests(status);

CREATE TABLE enquiries (
  id         INTEGER PRIMARY KEY AUTOINCREMENT,
  name       TEXT NOT NULL,
  email      TEXT NOT NULL,
  phone      TEXT,
  company    TEXT,
  product    TEXT,
  markets    TEXT,
  stage      TEXT,
  message    TEXT,
  created_at INTEGER NOT NULL
);

CREATE TABLE rate_limits (
  key          TEXT PRIMARY KEY,
  window_start INTEGER NOT NULL,
  count        INTEGER NOT NULL
);

INSERT INTO plans (id, name, tagline, price_inr, billing, price_note, features, fine_print, sort_order) VALUES
('basics',
 'Export Basics Session',
 'One hour, face to face, to understand how exporting really works.',
 3893, 'one_time', 'per session, plus GST',
 '["How exports work, end to end","The compliances required for your product and markets","Your questions answered, with a written summary of next steps"]',
 'Format and location are confirmed when you book.',
 1),
('full',
 'Full Service Retainer',
 'Hands on advisory to set up and run your exports.',
 9642, 'monthly', 'per month, plus GST',
 '["4 hours of support and advice each month","Advisory on setting up licences and registrations, including IEC and Port Code registration","Bank accounts and navigating remittances","Courier partner selection and set up","Support for your first shipment"]',
 'Registration fees payable to government agencies or other partners are charged on actuals.',
 2);

-- Password reset (added later; safe to run on its own)
CREATE TABLE IF NOT EXISTS reset_requests (
  id         INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id    INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  created_at INTEGER NOT NULL,
  token_hash TEXT,
  expires_at INTEGER,
  used_at    INTEGER
);
CREATE INDEX IF NOT EXISTS idx_reset_token ON reset_requests(token_hash);
