-- Jalankan SQL ini di Neon SQL Editor (1x saja) untuk mengaktifkan Admin Approval
ALTER TABLE profiles ADD COLUMN IF NOT EXISTS email TEXT;
ALTER TABLE profiles ADD COLUMN IF NOT EXISTS role TEXT NOT NULL DEFAULT 'user';
ALTER TABLE profiles ADD COLUMN IF NOT EXISTS status TEXT NOT NULL DEFAULT 'pending';
ALTER TABLE profiles ADD COLUMN IF NOT EXISTS order_note TEXT;

-- Jadikan email admin utama selalu approved & admin
UPDATE profiles
SET role = 'admin', status = 'approved'
WHERE LOWER(email) = 'rizalhamdi2418@gmail.com';

CREATE INDEX IF NOT EXISTS idx_profiles_status ON profiles(status);
