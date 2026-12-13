# SCHOOL DATA API v3 — Simple & Secure

Dashboard mobile-friendly untuk mengelola database PostgreSQL melalui Vercel + Neon. Tidak perlu mengisi Database URL, ADMIN_PASSWORD, atau SESSION_SECRET secara manual di source code.

## Cara pasang (Android juga bisa)
1. Upload ZIP project ini ke repository GitHub.
2. Di Vercel, import repository tersebut.
3. Di Vercel Marketplace / Storage, pilih Neon Postgres lalu klik Connect ke project. Integrasi Neon biasanya menambahkan environment connection string otomatis. Runtime mendukung `DATABASE_URL`, `POSTGRES_URL`, atau `POSTGRES_URL_NON_POOLING`.
4. Redeploy project jika Vercel meminta.
5. Buka URL website. Pada kunjungan pertama, buat password admin (minimal 10 karakter).
6. Dashboard → Import Dataset → upload file `DATA LENGKAP MAN 2 BEKASI.zip` yang sudah lu punya. Sistem otomatis mencari `biodata_lengkap.csv`, validasi header 46 kolom, lalu menyimpan semua record secara transaksi.

## Isi
- Dashboard ringkasan dataset dan record.
- Setup admin sekali, password disimpan dengan scrypt hash.
- Sesi admin acak disimpan sebagai hash di PostgreSQL; tidak perlu SESSION_SECRET.
- Import langsung ZIP sumber (maksimal 2.8 MB) tanpa ekstrak manual.
- Validasi header 46 kolom dan seluruh record sebelum insert.
- Data Explorer pencarian nama/NISN.
- API docs dan playground.
- Public summary hanya agregat; endpoint record lengkap memerlukan sesi admin.
- Tabel registry dataset dan import source metadata.

## API
- `GET /api/public/summary` — ringkasan publik non-identifying.
- `GET /api/private/students?page=1&limit=25&q=` — endpoint admin privat.

## Catatan penting
- ZIP sumber tidak ditanam di repository agar data pribadi siswa dan keluarga tidak ikut terpublikasi di GitHub.
- Sistem menyimpan semua 46 kolom asli di database privat. Jangan membuat endpoint publik untuk NIK, KK, nomor telepon, alamat, atau identitas keluarga siswa.
- Database belum dapat diuji live dari lingkungan ini karena memerlukan koneksi Neon/Vercel milik pemilik project. Setelah deploy, dashboard menampilkan error koneksi yang jelas bila Neon belum terhubung.
- Import awal ini mengenali format ZIP MAN 2 BEKASI yang diberikan. Dukungan import dataset dengan skema arbitrer perlu ditambahkan sebagai fitur terpisah; tabel registry sudah disiapkan.
# api-db-sekolah-vip
