import type { Metadata } from 'next';
import './globals.css';
import ThemeToggle from '@/components/ThemeToggle';

export const metadata: Metadata = {
  title: 'QuickGST | Modern Invoice Calculator',
  description: 'A premium, simple, and fast invoice and GST calculator built for Digital Heroes.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>
        <ThemeToggle />
        
        <header className="fixed top-5 left-5 z-50 no-print flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/70 dark:bg-black/70 backdrop-blur-md shadow-sm border border-black/5 dark:border-white/5 font-semibold text-sm text-slate-900 dark:text-white transition-all hover:scale-105 cursor-pointer">
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-blue-600 dark:text-blue-500">
            <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/>
            <polyline points="14 2 14 8 20 8"/>
          </svg>
          QuickGST
        </header>

        <main style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
          {children}
        </main>
        
        <footer className="no-print py-10 px-4 text-center mt-auto border-t border-border bg-background">
          <div style={{ marginBottom: '1.5rem' }}>
            <a 
              href="https://digitalheroesco.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="hero-btn"
            >
              Built for Digital Heroes
            </a>
          </div>
          <p className="text-muted-foreground text-[0.95rem] mb-2">
            Developed by <span className="text-foreground font-semibold">Hariharan I</span>
          </p>
          <p className="text-muted-foreground text-[0.95rem]">
            Contact: <a href="mailto:hariharani1401@gmail.com" className="text-blue-500 hover:text-blue-600 no-underline font-medium">hariharani1401@gmail.com</a>
          </p>
        </footer>
      </body>
    </html>
  );
}
