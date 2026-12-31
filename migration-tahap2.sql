-- Rupipoy Tahap 2: Tagihan Rutin & Catatan Hutang/Piutang Teman
CREATE TABLE IF NOT EXISTS recurring_bills (
  id TEXT NOT NULL,
  user_id TEXT NOT NULL REFERENCES profiles(user_id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  amount BIGINT NOT NULL CHECK (amount > 0),
  due_day INT NOT NULL CHECK (due_day BETWEEN 1 AND 31),
  wallet_id TEXT NOT NULL,
  category_id TEXT NOT NULL DEFAULT 'bills',
  last_paid_month TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY (user_id, id)
);

CREATE TABLE IF NOT EXISTS debts (
  id TEXT NOT NULL,
  user_id TEXT NOT NULL REFERENCES profiles(user_id) ON DELETE CASCADE,
  kind TEXT NOT NULL CHECK (kind IN ('piutang', 'hutang')),
  person TEXT NOT NULL,
  amount BIGINT NOT NULL CHECK (amount > 0),
  due_date DATE,
  phone TEXT,
  note TEXT,
  status TEXT NOT NULL DEFAULT 'open' CHECK (status IN ('open', 'paid')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY (user_id, id)
);

CREATE INDEX IF NOT EXISTS idx_recurring_bills_user ON recurring_bills(user_id);
CREATE INDEX IF NOT EXISTS idx_debts_user_status ON debts(user_id, status);
