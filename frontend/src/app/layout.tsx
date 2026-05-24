import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin', 'cyrillic'],
  display: 'swap',
  variable: '--font-inter',
});

export const metadata: Metadata = {
  title: 'Журнал работ | Строительный объект',
  description:
    'Журнал учёта строительных работ — фиксация объёмов, исполнителей и видов работ на объекте.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ru" className={inter.variable}>
      <body style={{ fontFamily: 'var(--font-inter), sans-serif' }}>
        <div className="app-wrapper">
          <header className="app-header">
            <div className="app-header-inner">
              <div className="app-logo">
                <div className="app-logo-icon">🏗️</div>
                <div>
                  <div className="app-logo-text">Журнал работ</div>
                  <div className="app-logo-sub">Строительный объект</div>
                </div>
              </div>
            </div>
          </header>
          <main className="main-content">{children}</main>
        </div>
      </body>
    </html>
  );
}
