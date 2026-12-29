# Panduan Deploy Rupipoy (Cloudflare Pages + Neon + Clerk + R2)

## 1. Setup Database — Neon PostgreSQL
1. Buat project baru di [neon.tech](https://neon.tech).
2. Buka **SQL Editor**, copy-paste seluruh isi file `schema.sql`, lalu klik **Run**.
3. Salin **Connection String** (format `postgresql://user:pass@ep-xxx.neon.tech/neondb?sslmode=require`).

## 2. Setup Login — Clerk
1. Buat aplikasi baru di [clerk.com](https://clerk.com) (aktifkan Email/Password dan/atau Google Sign-In).
2. Di menu **API Keys**, salin:
   - `CLERK_PUBLISHABLE_KEY` (`pk_live_...` atau `pk_test_...`)
   - `CLERK_SECRET_KEY` (`sk_live_...` atau `sk_test_...`)

## 3. Setup Storage Foto Struk — Cloudflare R2
1. Buka dashboard Cloudflare → **R2 Object Storage** → **Create bucket**.
2. Beri nama bucket: `rupipoy-receipts` (sesuai `wrangler.toml`).
3. Biarkan **Private** — akses foto hanya melalui `/api/receipt?key=...` yang sudah diverifikasi token Clerk & kepemilikan `user_id`.

## 4. Deploy ke Cloudflare Pages
1. Copy `rupipoy.html` terbaru ke dalam folder `public/index.html` (dan sertakan `public/cloud-sync.js`).
2. Push folder ini ke repository GitHub, lalu di Cloudflare Dashboard:
   - **Workers & Pages → Create → Pages → Connect to Git**.
   - **Build output directory**: `public` (build command kosong jika tanpa bundler, atau `npm install`).
3. Masuk ke **Settings → Environment Variables**, tambahkan:
   - `DATABASE_URL` = connection string Neon
   - `CLERK_SECRET_KEY` = secret key Clerk
   - `CLERK_PUBLISHABLE_KEY` = publishable key Clerk
4. Masuk ke **Settings → Functions → R2 Bucket Bindings**, tambahkan:
   - Variable name: `RECEIPTS_BUCKET`
   - R2 bucket: `rupipoy-receipts`
5. Klik **Save and Deploy** — selesai!

## Struktur Endpoint API (Pages Functions)
| Endpoint | Fungsi |
| :--- | :--- |
| `GET /api/config` | Mengirim `clerkPublishableKey` ke frontend (publik) |
| `GET /api/state` | Ambil seluruh data user + auto-seed profil/dompet/budget baru |
| `PUT /api/profile` | Ubah nama profil, mode privasi, cek mingguan |
| `POST / DELETE /api/transactions` | Catat/hapus transaksi (update saldo, tabungan, streak, & hapus foto R2) |
| `POST / PUT / DELETE /api/wallets` | CRUD dompet |
| `PUT / DELETE /api/budgets` | Tambah/ubah/hapus budget |
| `POST / PUT / DELETE /api/goals` | CRUD target tabungan |
| `POST /api/upload-receipt` | Upload foto struk (maks 5 MB) ke Cloudflare R2 |
| `GET /api/receipt?key=...` | Ambil foto struk privat milik user login |
