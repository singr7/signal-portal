import type { Metadata } from 'next';
import { DM_Serif_Display, Manrope, DM_Mono } from 'next/font/google';
import { Analytics } from '@vercel/analytics/next';
import './globals.css';
import Sidebar from '@/components/Sidebar';
import Topbar from '@/components/Topbar';

/* ── Fonts ───────────────────────────────────────────────────────────────── */
const dmSerif = DM_Serif_Display({
  weight: ['400'],
  style: ['normal', 'italic'],
  subsets: ['latin'],
  variable: '--font-dm-serif',
  display: 'swap',
});

const manrope = Manrope({
  subsets: ['latin'],
  variable: '--font-manrope',
  display: 'swap',
});

const dmMono = DM_Mono({
  weight: ['400', '500'],
  subsets: ['latin'],
  variable: '--font-dm-mono',
  display: 'swap',
});

/* ── Metadata ────────────────────────────────────────────────────────────── */
export const metadata: Metadata = {
  title: 'Signal — AI Intelligence Portal',
  description: 'Your weekly AI signal. 35+ curated stories across 7 sections.',
};

/* ── Root Layout ─────────────────────────────────────────────────────────── */
export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${dmSerif.variable} ${manrope.variable} ${dmMono.variable} h-full`}
    >
      <body className="flex h-full min-h-screen" style={{ background: 'var(--bg)', color: 'var(--text)' }}>
        {/* Fixed 210px sidebar */}
        <Sidebar />

        {/* Scrollable main column */}
        <div className="ml-[210px] flex flex-1 flex-col min-h-screen">
          <Topbar />
          <main className="flex-1 overflow-y-auto p-5">{children}</main>
        </div>

        <Analytics />
      </body>
    </html>
  );
}
