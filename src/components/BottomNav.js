// components/BottomNav.js
"use client";
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArchiveBoxIcon, SparklesIcon, CalendarDaysIcon } from '@heroicons/react/24/outline';

export default function BottomNav() {
  const pathname = usePathname();

  return (
    <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md z-50">
      {/* Floating Scan Button - positioned above nav */}
      <div className="absolute left-1/2 -translate-x-1/2 -top-7 z-10">
        <Link href="/scan">
          <div className={`bg-gradient-to-br from-[#C5A059] to-[#9F8043] p-5 rounded-full shadow-xl shadow-[#C5A059]/40 border-4 border-[#FDFBF7] transform transition hover:scale-105 active:scale-95 ${pathname === '/scan' ? 'ring-2 ring-[#C5A059]/30 ring-offset-2' : ''}`}>
            <SparklesIcon className="h-7 w-7 text-white" />
          </div>
        </Link>
      </div>

      {/* Main nav bar */}
      <nav className="glass-panel bg-[#FDFBF7] shadow-2xl shadow-stone-200/50 flex justify-between items-center px-8 py-4 pb-6">
        {/* Cabinet */}
        <Link 
          href="/shelf" 
          className={`flex flex-col items-center space-y-1 transition-colors ${pathname === '/shelf' ? 'text-[#C5A059]' : 'text-stone-400'}`}
        >
          <ArchiveBoxIcon className={`h-6 w-6 ${pathname === '/shelf' ? 'stroke-2' : 'stroke-1'}`} />
          <span className="text-[10px] font-medium tracking-widest uppercase">Cabinet</span>
        </Link>

        {/* Scan Label - centered below the floating button */}
        {/* <div className="flex flex-col items-center pt-4">
          <span className={`text-[10px] font-medium tracking-widest uppercase ${pathname === '/scan' ? 'text-[#C5A059]' : 'text-stone-400'}`}>Scan</span>
        </div> */}

        {/* Journal */}
        <Link 
          href="/tracker" 
          className={`flex flex-col items-center space-y-1 transition-colors ${pathname === '/tracker' ? 'text-[#C5A059]' : 'text-stone-400'}`}
        >
          <CalendarDaysIcon className={`h-6 w-6 ${pathname === '/tracker' ? 'stroke-2' : 'stroke-1'}`} />
          <span className="text-[10px] font-medium tracking-widest uppercase">Journal</span>
        </Link>
      </nav>
    </div>
  );
}