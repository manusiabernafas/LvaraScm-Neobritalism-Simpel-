import type { Metadata, Viewport } from 'next';
import { JetBrains_Mono, Pixelify_Sans, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';

const pixelifySans = Pixelify_Sans({
  weight: ['400', '600', '700'],
  subsets: ['latin'],
  variable: '--font-pixel',
  display: 'swap',
});

const plusJakartaSans = Plus_Jakarta_Sans({
  weight: ['400', '500', '600', '700'],
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  weight: ['400', '500', '700'],
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
});

export const viewport: Viewport = {
  themeColor: '#FF6B1A',
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  title: 'LvarScm — Retro Pixel ERP Supply Chain Management',
  description:
    'Aplikasi ERP Supply Chain Management berbasis PWA & SQLite dengan analitik OTIF, manajemen Purchase Order & vendor, serta export laporan Excel dan PDF ber-Kop Surat kustom.',
  manifest: '/manifest.json',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'LvarScm',
  },
  icons: {
    icon: [
      { url: '/icon.svg', type: 'image/svg+xml' },
      { url: '/pwa-192x192.png', sizes: '192x192', type: 'image/png' },
    ],
    apple: '/apple-touch-icon.png',
  },
  openGraph: {
    title: 'LvarScm — ERP Supply Chain Management',
    description:
      'Platform manajemen rantai pasok berbasis SQLite & PWA offline-ready dengan analitik pengadaan, manajemen PO, performa pemasok, dan laporan Kop Surat kustom.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'LvarScm — ERP Supply Chain Management',
    description:
      'Platform manajemen rantai pasok berbasis SQLite & PWA offline-ready dengan analitik pengadaan, manajemen PO, performa pemasok, dan laporan Kop Surat kustom.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="id"
      className={`${pixelifySans.variable} ${plusJakartaSans.variable} ${jetbrainsMono.variable}`}
    >
      <body
        suppressHydrationWarning
        className="min-h-screen bg-[#FAFAFC] text-[#141416] font-sans antialiased selection:bg-[#FF6B1A] selection:text-[#FFFFFF]"
      >
        {children}
      </body>
    </html>
  );
}
