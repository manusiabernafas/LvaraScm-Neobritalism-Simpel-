import Link from 'next/link';
import { ArrowLeft, Download, Image as ImageIcon } from 'lucide-react';
import { PixelMascotMini, SteppedPixelDivider } from '@/components/PixelArtAssets';

const SCREEN_PREVIEWS = [
  {
    title: '01. Dashboard & Hero Micro-Grid',
    subtitle: 'Navbar Minimalis, Maskot 16-Bit, Bilah Perintah, 3 Kartu Fitur Oranye & 6 KPI',
    src: '/tampilan-asset/01-dashboard-hero.jpg',
    file: '01-dashboard-hero.jpg',
  },
  {
    title: '02. Analitik Rantai Pasok & Bottleneck Alert',
    subtitle: 'Grafik Tren 6 Bulan, Panel Bottleneck Gelap, Leaderboard SLA & Pipeline 5 Tahap',
    src: '/tampilan-asset/02-analitik-scm.jpg',
    file: '02-analitik-scm.jpg',
  },
  {
    title: '03. Purchase Order, Goods Receipt & Pemasok',
    subtitle: 'PO Multi-Item, Approval > Rp 50 Jt oleh Super Admin, Goods Receipt & Direktori Vendor',
    src: '/tampilan-asset/03-purchase-order-vendor.jpg',
    file: '03-purchase-order-vendor.jpg',
  },
  {
    title: '04. Custom Kop & Logo Surat + Audit Admin',
    subtitle: 'Upload Logo Base64, Live Preview Kop Surat, Export Excel/PDF & Manajemen User SQLite',
    src: '/tampilan-asset/04-kop-surat-admin.jpg',
    file: '04-kop-surat-admin.jpg',
  },
];

export default function TampilanAssetPage() {
  return (
    <div className="min-h-screen bg-[#FAFAFC] text-[#141416]">
      <header className="sticky top-0 z-30 bg-[#FAFAFC]/95 backdrop-blur-md border-b border-[#141416]/8">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <PixelMascotMini className="w-7 h-7" />
            <span className="font-pixel text-2xl font-bold tracking-tight">
              Lvar<span className="text-[#FF6B1A]">Scm</span>
            </span>
            <span className="text-xs font-semibold text-[#5C5F66] hidden sm:inline">
              · Tampilan Asset
            </span>
          </div>

          <Link
            href="/"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#FF6B1A] text-[#FFFFFF] text-xs font-semibold hover:bg-[#EA580C] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Kembali ke Aplikasi</span>
          </Link>
        </div>
      </header>

      <section className="bg-pixel-grid pt-10 pb-8 px-4 sm:px-6">
        <div className="max-w-[1320px] mx-auto text-center space-y-3">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFF3EB] border border-[#FF6B1A]/30 text-xs font-bold uppercase tracking-wider text-[#FF6B1A]">
            <ImageIcon className="w-3.5 h-3.5" />
            <span>Galeri Aset Visual &amp; Tampilan Fitur</span>
          </span>
          <h1 className="font-pixel text-4xl sm:text-5xl font-bold text-[#141416]">
            Tampilan Asset LvarScm
          </h1>
          <p className="max-w-2xl mx-auto text-sm text-[#5C5F66]">
            Koleksi Logo 1:1, Thumbnail Landscape 1920×720 lengkap dengan ringkasan fitur aplikasi,
            serta pratinjau seluruh modul ERP Supply Chain Management.
          </p>
        </div>
      </section>

      <SteppedPixelDivider />

      <main className="max-w-[1320px] mx-auto px-4 sm:px-6 py-10 space-y-10">
        {/* Logo 1:1 & Thumbnail 1920x720 */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <section className="lg:col-span-4 bg-[#FFFFFF] rounded-2xl border border-[#141416]/10 shadow-soft-card p-5 flex flex-col justify-between gap-4">
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <div>
                  <h2 className="text-base font-bold">Logo Aplikasi (1:1)</h2>
                  <p className="text-xs text-[#5C5F66] font-mono">1024 × 1024 px · PNG</p>
                </div>
                <a
                  href="/tampilan-asset/logo-lvarscm-1x1.png"
                  download="logo-lvarscm-1x1.png"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#FF6B1A] text-[#FFFFFF] text-xs font-semibold hover:bg-[#EA580C]"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Unduh PNG</span>
                </a>
              </div>
              <div className="rounded-xl overflow-hidden border border-[#141416]/10 bg-[#FFF3EB]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/tampilan-asset/logo-lvarscm-1x1.png"
                  alt="Logo LvarScm 1:1"
                  referrerPolicy="no-referrer"
                  className="w-full aspect-square object-contain"
                />
              </div>
            </div>
          </section>

          <section className="lg:col-span-8 bg-[#FFFFFF] rounded-2xl border border-[#141416]/10 shadow-soft-card p-5 flex flex-col justify-between gap-4">
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <div>
                  <h2 className="text-base font-bold">Thumbnail Landscape (720 : 1920)</h2>
                  <p className="text-xs text-[#5C5F66] font-mono">
                    1920 × 720 px · PNG dengan Teks Fitur Aplikasi
                  </p>
                </div>
                <a
                  href="/tampilan-asset/thumbnail-lvarscm-1920x720.png"
                  download="thumbnail-lvarscm-1920x720.png"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#FF6B1A] text-[#FFFFFF] text-xs font-semibold hover:bg-[#EA580C]"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Unduh 1920×720</span>
                </a>
              </div>
              <div className="rounded-xl overflow-hidden border border-[#141416]/10 bg-[#FAFAFC]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/tampilan-asset/thumbnail-lvarscm-1920x720.png"
                  alt="Thumbnail LvarScm 1920x720 Landscape"
                  referrerPolicy="no-referrer"
                  className="w-full h-auto object-cover"
                />
              </div>
            </div>
          </section>
        </div>

        {/* All App Views */}
        <section className="space-y-4">
          <div>
            <h2 className="font-pixel text-2xl font-bold text-[#141416]">
              Pratinjau Tampilan &amp; Fitur Aplikasi
            </h2>
            <p className="text-sm text-[#5C5F66]">
              Dokumentasi visual seluruh halaman dan modul fungsional LvarScm ERP.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {SCREEN_PREVIEWS.map((item) => (
              <div
                key={item.file}
                className="bg-[#FFFFFF] rounded-2xl border border-[#141416]/10 shadow-soft-card overflow-hidden flex flex-col"
              >
                <div className="p-4 bg-[#FFF3EB] border-b border-[#FF6B1A]/15 flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-sm font-bold text-[#141416]">{item.title}</h3>
                    <p className="text-xs text-[#5C5F66] mt-0.5">{item.subtitle}</p>
                  </div>
                  <a
                    href={item.src}
                    download={item.file}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#FFFFFF] border border-[#141416]/12 text-xs font-semibold text-[#FF6B1A] hover:bg-[#FF6B1A] hover:text-[#FFFFFF] transition-colors shrink-0"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Unduh</span>
                  </a>
                </div>
                <div className="p-3 bg-[#FAFAFC]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.src}
                    alt={item.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-auto rounded-lg border border-[#141416]/10"
                  />
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
