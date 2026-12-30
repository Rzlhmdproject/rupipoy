-- Rupipoy Schema — Neon PostgreSQL (with Admin Approval & Lynk.id Order Verification)

CREATE TABLE IF NOT EXISTS profiles (
  user_id             TEXT PRIMARY KEY,
  email               TEXT,
  display_name        TEXT NOT NULL DEFAULT 'Pengguna',
  role                TEXT NOT NULL DEFAULT 'user' CHECK (role IN ('user', 'admin')),
  status              TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected')),
  order_note          TEXT,
  hide_balance        BOOLEAN NOT NULL DEFAULT FALSE,
  streak_days         INTEGER NOT NULL DEFAULT 0,
  streak_best         INTEGER NOT NULL DEFAULT 0,
  total_active_days   INTEGER NOT NULL DEFAULT 0,
  last_log_date       DATE,
  show_weekly_checkin BOOLEAN NOT NULL DEFAULT TRUE,
  created_at          TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at          TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS wallets (
  id         TEXT NOT NULL,
  user_id    TEXT NOT NULL REFERENCES profiles(user_id) ON DELETE CASCADE,
  name       TEXT NOT NULL,
  balance    BIGINT NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY (user_id, id)
);

CREATE TABLE IF NOT EXISTS budgets (
  user_id     TEXT NOT NULL REFERENCES profiles(user_id) ON DELETE CASCADE,
  category_id TEXT NOT NULL,
  limit_amt   BIGINT NOT NULL CHECK (limit_amt >= 10000),
  PRIMARY KEY (user_id, category_id)
);

CREATE TABLE IF NOT EXISTS savings_goals (
  id         TEXT NOT NULL,
  user_id    TEXT NOT NULL REFERENCES profiles(user_id) ON DELETE CASCADE,
  name       TEXT NOT NULL,
  saved      BIGINT NOT NULL DEFAULT 0,
  target     BIGINT NOT NULL CHECK (target > 0),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY (user_id, id)
);

CREATE TABLE IF NOT EXISTS transactions (
  id             BIGSERIAL PRIMARY KEY,
  user_id        TEXT NOT NULL REFERENCES profiles(user_id) ON DELETE CASCADE,
  type           TEXT NOT NULL CHECK (type IN ('expense', 'income', 'topup', 'saving')),
  description    TEXT NOT NULL,
  amount         BIGINT NOT NULL CHECK (amount > 0),
  wallet_id      TEXT NOT NULL,
  from_wallet_id TEXT,
  category_id    TEXT NOT NULL,
  goal_id        TEXT,
  tx_date        DATE NOT NULL,
  tx_time        TEXT NOT NULL DEFAULT '00:00',
  source         TEXT NOT NULL DEFAULT 'Manual',
  voucher_saved  BIGINT NOT NULL DEFAULT 0,
  receipt_key    TEXT,
  created_at     TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_tx_user_date ON transactions (user_id, tx_date DESC, id DESC);
CREATE INDEX IF NOT EXISTS idx_tx_user_type ON transactions (user_id, type);
CREATE INDEX IF NOT EXISTS idx_profiles_status ON profiles (status, created_at DESC);
