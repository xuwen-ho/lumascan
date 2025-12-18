// app/layout.tsx
import BottomNav from '@/components/BottomNav';
import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'LumaScan',
  description: 'NIR Authenticity Scanner',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-[#FDFBF7] text-slate-900 h-screen flex justify-center overflow-hidden">
        {/* Mobile Frame Container */}
        <div className="w-full max-w-md h-full bg-[#FDFBF7] flex flex-col relative shadow-2xl overflow-hidden">
          
          {/* Main Scrollable Content */}
          <main className="flex-1 overflow-y-auto pb-28 scrollbar-hide">
            {children}
          </main>

          <BottomNav />
        </div>
      </body>
    </html>
  );
}