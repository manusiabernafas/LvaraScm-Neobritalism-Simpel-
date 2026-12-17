import type { Metadata, Viewport } from 'next';
import { Archivo_Black, JetBrains_Mono, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';

const archivoBlack = Archivo_Black({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  weight: ['400', '500', '700'],
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
});

const plusJakartaSans = Plus_Jakarta_Sans({
  weight: ['400', '500', '600', '700'],
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

export const viewport: Viewport = {
  themeColor: '#0A0A0A',
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  title: 'LvarScm — Sistem ERP Supply Chain Management',
  description:
    'Aplikasi ERP Supply Chain Management berbasis PWA dengan analitik OTIF, manajemen Purchase Order & vendor, serta export laporan Excel dan PDF ber-Kop Surat kustom.',
  manifest: '/manifest.json',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'black-translucent',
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
    title: 'LvarScm — Sistem ERP Supply Chain Management',
    description:
      'Platform manajemen rantai pasok offline-ready dengan analitik pengadaan, manajemen PO, performa pemasok, dan laporan Kop Surat kustom.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'LvarScm — Sistem ERP Supply Chain Management',
    description:
      'Platform manajemen rantai pasok offline-ready dengan analitik pengadaan, manajemen PO, performa pemasok, dan laporan Kop Surat kustom.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="id"
      className={`${archivoBlack.variable} ${jetbrainsMono.variable} ${plusJakartaSans.variable}`}
    >
      <body
        suppressHydrationWarning
        className="min-h-screen bg-[#0B4F6C] text-[#0A0A0A] font-sans antialiased selection:bg-[#FACC15] selection:text-[#0A0A0A]"
      >
        {children}
      </body>
    </html>
  );
}
