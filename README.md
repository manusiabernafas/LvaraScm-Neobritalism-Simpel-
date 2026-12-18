# LvarScm — ERP Supply Chain Management (PWA + SQLite)

Aplikasi web ERP Supply Chain Management (SCM) berbahasa Indonesia yang dibangun menggunakan **Next.js (App Router, TypeScript)**, **Tailwind CSS**, **SQLite (`node:sqlite`)**, dan dukungan **Progressive Web App (PWA)** offline-ready dengan fitur **Custom Kop & Logo Laporan** untuk export **Excel (`.xlsx`)** dan **PDF (`.pdf`)**.

---

## Fitur Utama

1. **Desain Retro Pixel-Art Playful (Tema Oranye)**
   - Kanvas putih bermotif *micro-grid* (`20px × 20px`), pemisah gelombang piksel bertingkat (*stepped pixel divider*), maskot piksel 16-bit, serta kartu fitur bernuansa oranye cerah (`#FF6B1A`) dan peach (`#FFF3EB`).
2. **Database SQLite Lokal (`data/lvarscm.db`) + Cache Offline PWA**
   - Menggunakan modul bawaan Node.js `node:sqlite` (`DatabaseSync`) dengan mode WAL, migrasi skema otomatis, dan *auto-seeding* data contoh saat aplikasi pertama kali dijalankan.
   - Mendukung sinkronisasi cache `localStorage` dan Service Worker (`/sw.js`) agar aplikasi tetap dapat dibuka saat offline serta dapat diinstal melalui tombol **Install PWA**.
3. **Analitik Rantai Pasok (SCM Analytics)**
   - 6 metrik KPI utama: Total Spend, Jumlah PO Aktif, OTIF (%), Rata-rata Lead Time (hari), Fill Rate (%), dan Skor SLA Pemasok.
   - Grafik tren pengadaan 6 bulan (SVG responsif), Leaderboard Pemasok, Bottleneck Alert, Analisis Kategori Spend, dan Pipeline Tracking 5 tahap (`PO Terbit` → `Diproses Supplier` → `In Transit` → `QC / Inspeksi` → `Diterima di Gudang`).
4. **Manajemen Purchase Order, Goods Receipt & Pemasok**
   - Pembuatan PO multi-item otomatis menghitung total nilai dan mewajibkan persetujuan **Super Admin** untuk PO bernilai `> Rp 50.000.000`.
   - Pencatatan penerimaan barang (**Goods Receipt**), pelaporan kendala keterlambatan, dan direktori vendor lengkap dengan skor SLA.
5. **Custom Kop & Logo + Export Excel & PDF**
   - Unggah logo perusahaan (Base64), atur nama entitas, tagline, alamat, kontak, NPWP, serta tanda tangan penanggung jawab lengkap dengan **Live Preview**.
   - Export **Excel (`.xlsx`)** 4 sheet (`Purchase_Orders`, `Performa_Supplier`, `Analitik_SCM`, dan `Audit_Log` khusus Super Admin) serta export **PDF (`.pdf`)** ber-Kop Surat resmi.
6. **Sistem 2 Role User (RBAC) & Audit Log**
   - Role Switcher cepat & modal Login antara **Admin SCM** dan **Super Admin**, beserta panel manajemen akun, Audit Log, dan Reset Data Demo.

---

## Prasyarat Sistem

Pastikan lingkungan Anda memenuhi syarat berikut sebelum instalasi:

- **Node.js v22.5.0 atau lebih baru** (wajib karena aplikasi memakai modul bawaan `node:sqlite` tanpa dependensi kompilasi C++ tambahan; direkomendasikan **Node.js v22.24+**).
- **npm** (bawaan Node.js).

Periksa versi Node.js di terminal:

```bash
node -v
```

---

## Petunjuk Instalasi & Menjalankan Aplikasi

### 1. Masuk ke Direktori Proyek & Instal Dependensi

```bash
cd lvarscm
npm install
```

### 2. Konfigurasi Environment (Opsional)

Aplikasi berjalan langsung tanpa konfigurasi wajib untuk database SQLite lokal. Jika Anda ingin menyalin template environment:

```bash
cp .env.example .env
```

### 3. Jalankan Mode Pengembangan (Development)

```bash
npm run dev
```

Buka browser dan akses:

```
http://localhost:3000
```

Saat API pertama kali diakses (`/api/scm/bootstrap`), folder `data/` dan file database SQLite **`data/lvarscm.db`** akan dibuat serta diisi data contoh secara otomatis.

### 4. Build & Jalankan Mode Produksi (Production)

```bash
npm run build
npm run start
```

Untuk memeriksa tipe TypeScript dan linter ESLint:

```bash
npm run lint
```

---

## Kredensial Demo

Gunakan tombol **Role Switcher** di bilah navigasi atas atau modal **Login**:

| Role | Email | PIN | Hak Akses |
| :--- | :--- | :---: | :--- |
| **Admin SCM** | `admin@lvarscm.id` | `1111` | Buat draf PO, update status pengiriman, catat Goods Receipt, kelola pemasok, lihat analitik, preview Kop & export Excel/PDF. |
| **Super Admin** | `superadmin@lvarscm.id` | `9999` | Akses penuh: edit Custom Kop & Logo, approve/tolak PO `> Rp 50 Jt`, hapus PO/pemasok, kelola akun user, lihat Audit Log (termasuk sheet `Audit_Log` di Excel), dan Reset Data Demo. |

---

## Struktur Proyek Utama

```text
├── app/
│   ├── api/scm/             # Endpoint REST API Next.js yang terhubung ke SQLite
│   ├── globals.css          # Utilitas Tailwind v4, micro-grid piksel, & token warna Oranye
│   ├── layout.tsx           # Konfigurasi font (Pixelify Sans, Plus Jakarta Sans, JetBrains Mono) & PWA
│   └── page.tsx             # Halaman utama aplikasi
├── components/
│   ├── AdminAndAuditModule.tsx
│   ├── AuthModal.tsx
│   ├── DashboardAndAnalytics.tsx
│   ├── KopSuratModule.tsx
│   ├── LvarScmWorkspace.tsx
│   ├── NavbarAndTicker.tsx
│   ├── PixelArtAssets.tsx   # Maskot 16-bit, pulau piksel, ikon kartu, & pembatas gelombang piksel
│   ├── PurchaseOrderModule.tsx
│   ├── SupplierModule.tsx
│   └── WindowFrame.tsx
├── data/
│   └── lvarscm.db           # File database SQLite (otomatis dibuat saat runtime)
├── hooks/
│   └── use-pwa.ts           # Hook Service Worker, status online/offline, & Install PWA
├── lib/
│   ├── db.ts                # Koneksi SQLite (node:sqlite), skema tabel, & auto-seed
│   ├── export-reports.ts    # Generator Excel (.xlsx) & PDF (.pdf) ber-Kop Surat
│   ├── formatters.ts        # Format Rupiah & tanggal Indonesia
│   ├── seed-data.ts         # Data contoh SCM & kalkulasi metrik KPI
│   └── types.ts             # Definisi tipe TypeScript
└── public/
    ├── manifest.json        # Web App Manifest PWA
    ├── sw.js                # Service Worker offline-first
    └── icon.svg / *.png     # Ikon aplikasi PWA bertema piksel oranye
```
