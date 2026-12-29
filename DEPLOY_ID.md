# Panduan Deploy Rupipoy (100% Gratis Tanpa Kartu!)
Stack: **Cloudflare Pages + Neon PostgreSQL + Clerk + Cloudinary**

## 1. Neon PostgreSQL (Database)
1. Buat project di [neon.tech](https://neon.tech).
2. Buka **Postgres database → SQL Editor**, jalankan isi `schema.sql`.
3. Salin **`DATABASE_URL`** (`postgresql://...`).

## 2. Clerk (Login)
1. Buat app di [clerk.com](https://clerk.com) (aktifkan Email & Google).
2. Di **API Keys**, salin **`CLERK_PUBLISHABLE_KEY`** (`pk_...`) dan **`CLERK_SECRET_KEY`** (`sk_...`).

## 3. Cloudinary (Gudang Foto Struk — Tanpa Kartu)
1. Daftar gratis di [cloudinary.com](https://cloudinary.com).
2. Di halaman **Dashboard**, salin:
   - **`CLOUDINARY_CLOUD_NAME`**
   - **`CLOUDINARY_API_KEY`**
   - **`CLOUDINARY_API_SECRET`**

## 4. Deploy ke Cloudflare Pages
1. Push folder ini ke GitHub.
2. Di Cloudflare Dashboard → **Compute → Workers & Pages → Create → Pages → Connect to Git**.
3. Pilih repo **`rupipoy`**, **Build command**: *(kosong)*, **Build output directory**: `public` → **Save and Deploy**.
4. Masuk ke **Settings → Variables and Secrets**, tambahkan **6 kode**:
   - `DATABASE_URL`
   - `CLERK_PUBLISHABLE_KEY`
   - `CLERK_SECRET_KEY`
   - `CLOUDINARY_CLOUD_NAME`
   - `CLOUDINARY_API_KEY`
   - `CLOUDINARY_API_SECRET`
5. Pindah ke **Deployments → titik tiga `⋯` → Retry deployment**.
