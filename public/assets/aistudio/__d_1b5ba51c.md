---
name: retro-pixel-ai-landing-ui
description: Sistem desain landing page AI dan SaaS bergaya Retro Pixel-Art Playful dengan kanvas putih bermotif micro-grid halus, aksen pink magenta cerah (#FF389C), tipografi bitmap/pixel untuk judul utama yang dipadukan dengan sans-serif modern, maskot pixel-art menggemaskan, dan pemisah gelombang piksel bertingkat.
---

# Retro Pixel-Art & Playful AI Agent Design System

Gunakan pedoman desain ini saat membangun *landing page* produk AI, *agentic tools*, aplikasi kreatif, atau *developer tools* yang ingin tampil ramah, nostalgik, dan menonjol melalui perpaduan estetika *8-bit/16-bit pixel art* dengan antarmuka web modern yang bersih.

## 1. Palet Warna (Color Tokens)

Sistem warna memadukan kanvas terang bergaya kertas grafik di bagian atas dengan blok warna *hot pink / magenta* yang kontras di bagian bawah:

- **Kanvas & Permukaan (Backgrounds & Surfaces):**
  - `bg-hero-grid`: `#FAFAFC` (Putih bersih dengan garis *micro-grid* `#ECEEF2` sebagai latar bagian *hero*)
  - `bg-section-magenta`: `#FF389C` (Pink magenta cerah / *Vibrant Bubblegum* sebagai latar utama bagian fitur bawah)
  - `bg-card-blush`: `#FFF0F7` (Pink pastel sangat lembut untuk permukaan kartu fitur di atas latar magenta)
  - `bg-input-white`: `#FFFFFF` (Putih murni untuk bilah input *prompt* AI)
- **Aksen Piksel & Ilustrasi (Pixel Art & Brand Accents):**
  - `accent-pink-primary`: `#FF389C` (Pink cerah untuk tombol utama `Get started`, bingkai *prompt bar*, tautan `Learn more`, dan efek sinar piksel)
  - `accent-pink-soft`: `#FF94C8` (Pink permen untuk siluet bukit piksel jauh dan gradasi awan)
  - `pixel-outline-plum`: `#2E091D` (Ungu gelap pekat mendekati hitam untuk garis tepi ilustrasi *pixel art* dan bayangan pohon)
- **Teks & Netral (Ink & Neutral Text):**
  - `ink-primary`: `#141416` (Hitam pekat untuk judul utama *pixel display* dan judul kartu fitur)
  - `ink-secondary`: `#5C5F66` (Abu-abu netral untuk subjudul *hero* dan deskripsi singkat pada kartu)
  - `ink-on-pink`: `#FFFFFF` (Putih bersih untuk teks tombol utama dan *eyebrow label* di atas latar magenta)

---

## 2. Tipografi (Typography)

Kontras tipografi diciptakan dengan memadukan huruf *pixel/bitmap* yang tegas pada tajuk utama dengan huruf *geometric sans-serif* yang sangat mudah dibaca pada elemen UI dan paragraf:

- **Pixel Display Font Family:** `'Pixelify Sans'`, `'Silkscreen'`, atau `'Press Start 2P'`, monospace (digunakan khusus untuk *Brand Wordmark* dan *Hero Headline*).
- **Modern UI Sans Font Family:** `'Plus Jakarta Sans'`, `'Inter'`, atau `'DM Sans'`, sans-serif.
- **Hierarki Ukuran & Ketebalan:**
  - **Hero Pixel Headline (`Small pixels. Big brain.`):** `44px – 56px`, `font-weight: 700`, `line-height: 1.08`, `letter-spacing: -0.02em`, rata tengah.
  - **Navbar Brand Logo (`Pixo`):** `22px – 26px`, `font-weight: 700` (menggunakan *Pixel Display Font*).
  - **Section Eyebrow (`BUILT FOR REAL WORK`):** `11px – 12px`, `font-weight: 700`, `letter-spacing: 0.08em`, `text-transform: uppercase`.
  - **Feature Card Title (`Plan & create`):** `16px – 18px`, `font-weight: 700` (*Modern UI Sans*).
  - **Body & Card Description:** `13px – 14px`, `font-weight: 400 – 500`, `line-height: 1.5`, warna `ink-secondary`.
  - **CTA & Micro Links (`Get started ->`, `Learn more ->`):** `12px – 13px`, `font-weight: 600`.

---

## 3. Aturan Tekstur Piksel, Pemisah Seksi, & Ikonografi

Ciri khas utama desain ini terletak pada detail elemen retro yang diterapkan secara terukur tanpa membuat antarmuka terasa berantakan:

1. **Latar Kertas Grafik Halus (Subtle Micro-Grid Canvas):**
   - Area *hero* menggunakan pola kotak-kotak halus berukuran `20px × 20px` dengan garis `1px solid rgba(0, 0, 0, 0.04)` yang memudar lembut ke arah bawah.
2. **Pemisah Gelombang Piksel Bertingkat (Stepped Pixel Divider):**
   - Transisi antara latar putih *hero* (`#FAFAFC`) dan seksi pink bawah (`#FF389C`) menggunakan batas bergerigi kotak-kotak (*staircase pixel art wave*), dilengkapi taburan piksel persegi kecil (`4px × 4px` hingga `6px × 6px`) berwarna pink di area putih dan berwarna putih di area pink.
3. **Ilustrasi Maskot & Ikon 16-Bit (Crisp Pixel Art Rendering):**
   - Karakter maskot (seperti hantu putih bermata besar dengan gelembung bicara hati) serta ikon di dalam kartu (`lampu ide`, `kalender`, `tumpukan layer`) dirender dengan gaya *pixel art* bertepi gelap (`#2E091D`) dan aksen pink.
   - Wajib menerapkan `image-rendering: pixelated;` pada seluruh aset gambar/sprite piksel agar tetap tajam di layar beresolusi tinggi.
4. **Radius Sudut Modern (Soft Rounded Containers):**
   - Meskipun bertema retro, wadah interaktif tetap menggunakan sudut membulat modern:
     - **AI Prompt Input Bar:** `rounded-full` atau `rounded-2xl` (`16px`) dengan `border: 1.5px solid #FF389C` dan bayangan halus `0 8px 24px rgba(255, 56, 156, 0.12)`.
     - **Feature Cards:** `rounded-2xl` (`16px`) tanpa *border* gelap, mengandalkan kontras warna `#FFF0F7` di atas latar `#FF389C`.
     - **Action Buttons:** `rounded-lg` (`8px – 10px`) berlatar `#FF389C` dengan teks putih.

---

## 4. Spesifikasi Komponen Utama (Component Blueprint)

- **Minimalist Top Navbar:**
  - Kiri: Ikon maskot *pixel art* mini (`28px`) + nama merek bertipografi piksel (`Pixo`).
  - Tengah: 3 hingga 4 tautan navigasi teks bersih (`Features`, `Pricing`, `About`) dengan jarak horizontal `32px`.
  - Kanan: Tombol aksi persegi membulat berwarna pink solid (`Get started ->`).
- **Mascot-Anchored Hero & AI Prompt Bar:**
  - Judul piksel 2 baris rata tengah + subjudul 2 baris ringkas di bawahnya.
  - Ilustrasi maskot utama berada tepat di tengah panggung, diapit pulau-pulau kecil bergaya *platformer game* di sisi kiri dan kanan layar.
  - **Interactive AI Prompt Bar:** Diposisikan tepat di bawah maskot (lebar maksimal `540px`), berisi ikon bintang kilau (*pixel sparkle*) di kiri, *placeholder* (`Ask Pixo anything...`), dan tombol kirim kotak pink (`#FF389C`) dengan ikon panah putih di ujung kanan.
- **3-Column Horizontal-Icon Feature Cards:**
  - Ditempatkan di atas blok latar magenta bawah di bawah label rata tengah `BUILT FOR REAL WORK`.
  - Setiap kartu menggunakan tata letak **2 kolom internal**: kolom kiri berisi ikon *pixel art* berukuran `40px × 40px`, sedangkan kolom kanan berisi judul tebal, deskripsi 2 baris, dan tautan aksi pink (`Learn more ->`).

---

## 5. Instruksi Implementasi CSS / Tailwind

Saat menghasilkan kode HTML/React/CSS menggunakan skill ini:
1. Buat pola latar *micro-grid* pada seksi *hero* menggunakan utilitas CSS berikut:
   ```css
   .bg-pixel-grid {
     background-color: #FAFAFC;
     background-image: 
       linear-gradient(to right, rgba(20, 20, 22, 0.04) 1px, transparent 1px),
       linear-gradient(to bottom, rgba(20, 20, 22, 0.04) 1px, transparent 1px);
     background-size: 20px 20px;
   }