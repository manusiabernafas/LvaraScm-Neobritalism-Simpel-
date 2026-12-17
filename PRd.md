# Product Requirements Document (PRD)
## LvaraSales — Aplikasi ERP Penjualan & Distribusi (PWA)

* **Nama Produk:** LvaraSales
* **Versi Dokumen:** 1.1
* **Bahasa Aplikasi:** Bahasa Indonesia
* **Platform:** Web & Progressive Web App (bisa dipasang di HP Android/iOS dan Komputer)

---

## 1. Ringkasan Produk
**LvaraSales** adalah aplikasi manajemen penjualan dan distribusi (*Sales & Distribution ERP*) yang membantu tim sales mencatat pesanan pelanggan dengan cepat, memantau proses pengiriman hingga barang tiba di tujuan, serta membaca performa bisnis lewat dasbor analitik yang lengkap.

Dilengkapi fitur **Custom Kop Laporan**, setiap dokumen laporan PDF maupun Excel yang diunduh otomatis menampilkan logo perusahaan, alamat resmi, kontak, dan kolom tanda tangan penanggung jawab. Karena dibangun sebagai **PWA (Progressive Web App)**, tim lapangan maupun admin kantor dapat memasang **LvaraSales** langsung ke layar utama ponsel atau komputer dan tetap bekerja lancar meskipun koneksi internet tidak stabil.

---

## 2. Masalah Bisnis yang Diselesaikan
1. **Pesanan tercecer & terlambat diproses:** Order dari WhatsApp atau catatan manual sering terlewat sebelum masuk ke bagian pengiriman.
2. **Status pengiriman tidak transparan:** Tim admin dan pemilik usaha kesulitan memastikan mana pesanan yang masih dikemas, sedang di jalan, atau sudah diterima pelanggan.
3. **Sulit membaca performa wilayah & tim sales:** Tanpa analitik terpusat, sulit mengetahui area distribusi mana yang paling menguntungkan dan pelanggan mana yang paling aktif.
4. **Laporan belum siap cetak/kirim ke manajemen & klien:** Tim harus mengedit ulang file PDF atau Excel secara manual untuk menambahkan logo, alamat perusahaan, dan tanda tangan resmi.
5. **Minim pengawasan perubahan data:** Risiko perubahan diskon, pembatalan order, atau penghapusan data pelanggan tanpa persetujuan pimpinan.

---

## 3. Peran Pengguna & Hak Akses (2 Level User)

| Aktivitas / Hak Akses | Admin Sales & Distribusi | Super Admin |
| :--- | :---: | :---: |
| Mencatat pesanan baru (*Sales Order*) | ✅ | ✅ |
| Memperbarui status pengiriman / surat jalan | ✅ | ✅ |
| Melihat & menambah data pelanggan / outlet | ✅ | ✅ |
| Melihat Dashboard Analitik penjualan & distribusi | ✅ | ✅ |
| Mengunduh laporan Excel & PDF ber-kop resmi | ✅ | ✅ |
| Mengatur & mengubah **Custom Kop Laporan** | ❌ (Lihat saja) | ✅ |
| Mengatur target penjualan & batas diskon | ❌ | ✅ |
| Menyetujui pembatalan order / retur | ❌ | ✅ |
| Menghapus master pelanggan & produk | ❌ | ✅ |
| Mengelola akun pengguna (Admin & Super Admin) | ❌ | ✅ |
| Melihat riwayat aktivitas lengkap (*Audit Log*) | ❌ | ✅ |

---

## 4. Fitur Utama & Analitik
* **Asisten Pencatatan Pintar (AI Prompt Bar):** Pengguna cukup mengetik pesanan dalam kalimat sehari-hari (contoh: *"Order 20 karton dari Toko Maju Jaya kirim ke Surabaya"*), lalu sistem menyiapkan draf pesanan secara otomatis.
* **Dashboard Analitik Penjualan & Distribusi:**
  * **6 Indikator Utama (KPI):** Total omzet, jumlah pesanan, ketepatan waktu pengiriman (*On-Time Delivery*), rata-rata nilai pesanan, outlet aktif, dan tingkat retur.
  * **Grafik Omzet vs Target:** Memudahkan evaluasi pencapaian bulanan.
  * **Alur Status Pesanan (*Sales Funnel*):** Memantau pergerakan dari *Order Baru* hingga *Terkirim / Lunas*.
  * **Performa Wilayah Distribusi:** Menilai kontribusi omzet dan keberhasilan kirim di setiap area.
  * **Leaderboard Pelanggan & Tim Sales:** Mengetahui outlet penyumbang omzet terbesar serta pencapaian tiap tenaga penjual.
* **Pengaturan Custom Kop Laporan (Fitur Khusus):**
  * Unggah logo perusahaan, isi nama distributor/usaha, bidang usaha, alamat lengkap, nomor telepon/WhatsApp, email, website, dan NPWP (opsional).
  * Atur blok tanda tangan bagian bawah dokumen (kota terbit, jabatan, dan nama penanggung jawab).
  * Dilengkapi pratinjau langsung (*live preview*) agar tampilan kop dapat dicek sebelum dicetak.
* **Export Laporan Instan:**
  * **Excel (`.xlsx`):** Multi-lembar berisi informasi kop perusahaan, data pesanan, ringkasan per wilayah, analitik outlet, dan *audit log* (khusus Super Admin).
  * **PDF (`.pdf`):** Laporan penjualan dan distribusi resmi siap cetak lengkap dengan **Logo, Kop Surat, tabel berwarna rapi, dan kolom tanda tangan**.

---

## 5. Ukuran Keberhasilan Produk
* Waktu pencatatan satu pesanan pelanggan turun menjadi **di bawah 30 detik**.
* Tingkat pengiriman tepat waktu (*On-Time Delivery*) meningkat menjadi **≥ 95%**.
* Penyusunan laporan mingguan/bulanan penjualan ber-kop resmi selesai dalam **kurang dari 3 menit**.
