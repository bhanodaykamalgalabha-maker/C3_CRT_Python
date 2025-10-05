import './globals.css';
import { ReactNode } from 'react';

export const metadata = {
  title: 'Audio AI Studio',
  description: 'Ultra-realistic TTS/STT and Dubbing Studio',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen antialiased">
        <div className="min-h-screen flex flex-col">
          <header className="border-b">
            <div className="mx-auto max-w-7xl px-6 py-4 flex items-center justify-between">
              <a href="/" className="font-semibold">Audio AI Studio</a>
              <nav className="flex gap-4 text-sm">
                <a href="/pricing">Pricing</a>
                <a href="/dashboard">Dashboard</a>
                <a href="/studio">Studio</a>
                <a href="/developers">API</a>
                <a href="/signin" className="px-3 py-1 rounded bg-brand-600 text-white">Sign in</a>
              </nav>
            </div>
          </header>
          <main className="flex-1">{children}</main>
          <footer className="border-t">
            <div className="mx-auto max-w-7xl px-6 py-8 text-sm text-gray-500">
              © {new Date().getFullYear()} Audio AI Studio
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}
