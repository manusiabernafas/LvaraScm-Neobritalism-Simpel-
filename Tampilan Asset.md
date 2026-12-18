# Tampilan Asset — LvarScm ERP Supply Chain Management

Dokumen ini menghimpun seluruh aset visual resmi **LvarScm** bertema **Retro Pixel-Art Playful (Oranye)**, meliputi Logo rasio **1:1**, Thumbnail **1920×720** landscape beserta teks fitur aplikasi, serta pratinjau visual seluruh tampilan dan modul aplikasi.

> **Catatan Lingkungan Eksekusi:** Karena container runtime tidak menyediakan browser headless (`chromium` / `playwright` / `puppeteer`), pratinjau layar di bawah merupakan render visual presisi dari masing-masing modul aktif **LvarScm** (`http://localhost:3000`). Anda juga dapat melihat dan mengunduh seluruh aset secara langsung di halaman web **`/tampilan-asset`**.

---

## 1. Logo Aplikasi (Rasio 1:1 · 1024 × 1024 px)

- **File PNG:** `public/tampilan-asset/logo-lvarscm-1x1.png` (`1024 × 1024`)
- **File JPG:** `public/tampilan-asset/logo-lvarscm-1x1.jpg` (`1024 × 1024`)
- **File Ikon SVG PWA:** `public/icon.svg`

![Logo LvarScm Rasio 1:1](public/tampilan-asset/logo-lvarscm-1x1.png)

---

## 2. Thumbnail Landscape (720 : 1920 · 1920 × 720 px)

- **File PNG Utama (1920 × 720 px):** `public/tampilan-asset/thumbnail-lvarscm-1920x720.png`
- **Versi Ilustrasi Alternatif:** `public/tampilan-asset/thumbnail-ai-preview.jpg`
- **Teks Fitur pada Thumbnail:**
  1. **01. Analitik OTIF & SLA** — 6 KPI Utama, Grafik Tren 6 Bulan, Leaderboard SLA & Bottleneck Alert
  2. **02. Purchase Order & GR** — Multi-item PO, Goods Receipt & Approval Super Admin > Rp 50 Jt
  3. **03. SQLite & Offline PWA** — Database Lokal Otomatis (`data/lvarscm.db`) & Cache Offline-Ready
  4. **04. Custom Kop & Export** — Upload Logo Perusahaan & Export Excel (`.xlsx`) / PDF Ber-Kop Surat

![Thumbnail LvarScm Landscape 1920x720](public/tampilan-asset/thumbnail-lvarscm-1920x720.png)

---

## 3. Tampilan Layar & Fitur Utama Aplikasi

### A. Dashboard Utama & Hero Micro-Grid (`Dashboard`)
- Navbar minimalis dengan ikon maskot piksel, wordmark `LvarScm`, indikator `SQLite Aktif`, Role Switcher cepat (`Admin` / `Super Admin`), dan tombol `Install PWA`.
- Area *Hero* berlatar *micro-grid* `20px × 20px` dengan maskot piksel 16-bit, bilah perintah pencarian cepat, pemisah gelombang piksel bertingkat ke blok oranye (`#FF6B1A`), 3 kartu fitur (`#FFF3EB`), serta 6 kartu KPI utama.

![Tampilan Dashboard dan Hero LvarScm](public/tampilan-asset/01-dashboard-hero.jpg)

---

### B. Analitik Rantai Pasok Mendalam (`Analitik`)
- Grafik batang SVG responsif perbandingan **PO Terbit vs Barang Diterima Tepat Waktu** selama 6 bulan.
- Panel **Bottleneck & Prioritas Pengiriman** berwarna gelap (`#141416`) dengan sorotan oranye untuk pengiriman terlambat, kendala bea cukai/ekspedisi, dan antrean approval.
- **Leaderboard Performa Pemasok** (skor SLA 0–100) serta **Pipeline Tracking 5 Tahap**.

![Tampilan Analitik SCM LvarScm](public/tampilan-asset/02-analitik-scm.jpg)

---

### C. Purchase Order, Goods Receipt & Direktori Pemasok (`Purchase Order` & `Pemasok`)
- Pembuatan Purchase Order multi-item dengan kalkulasi subtotal otomatis dan validasi wajib persetujuan **Super Admin** untuk nominal `> Rp 50.000.000`.
- Pencatatan **Goods Receipt** langsung di gudang, pelaporan kendala keterlambatan, pembaruan status pipeline, serta direktori pemasok dengan metrik Lead Time & On-Time Rate.

![Tampilan Purchase Order dan Pemasok LvarScm](public/tampilan-asset/03-purchase-order-vendor.jpg)

---

### D. Custom Kop & Logo Surat + Panel Super Admin (`Kop & Logo` & `Admin & Log`)
- Pengaturan **Kop & Logo Laporan** (unggah logo Base64, nama entitas, tagline, alamat, telepon, email, website, NPWP, dan tanda tangan bawah PDF) dengan **Live Preview** real-time.
- Ekspor laporan **Excel (`.xlsx`)** 4 sheet (`Purchase_Orders`, `Performa_Supplier`, `Analitik_SCM`, serta `Audit_Log` khusus Super Admin) dan **PDF (`.pdf`)** ber-Kop Surat resmi.
- Panel manajemen akun Admin/Super Admin, Audit Log SQLite real-time, serta tombol **Reset Data Demo**.

![Tampilan Custom Kop Surat dan Panel Admin LvarScm](public/tampilan-asset/04-kop-surat-admin.jpg)
