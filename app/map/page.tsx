'use client';

import dynamic from 'next/dynamic';
import Link from 'next/link';
import { Home, BookOpen } from 'lucide-react';

// React Flow はSSRに対応していないためdynamic importが必要
const MapCanvas = dynamic(() => import('@/components/map/MapCanvas'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-screen flex items-center justify-center bg-slate-50">
      <div className="text-center">
        <div className="w-10 h-10 rounded-full bg-violet-100 flex items-center justify-center mx-auto mb-3 animate-pulse">
          <span className="text-violet-600 text-sm font-bold">今</span>
        </div>
        <p className="text-sm text-slate-400">マップを準備しています…</p>
      </div>
    </div>
  ),
});

export default function MapPage() {
  return (
    <div className="relative w-full h-screen">
      <MapCanvas />

      {/* ナビゲーションリンク */}
      <div className="absolute top-4 left-20 flex items-center gap-1 z-10">
        <Link
          href="/"
          className="flex items-center gap-1.5 text-[11px] text-slate-400 hover:text-slate-600 transition px-2.5 py-1.5 rounded-xl bg-white/80 backdrop-blur-sm border border-slate-100 shadow-sm"
        >
          <Home size={11} />
          ホーム
        </Link>
        <Link
          href="/logs"
          className="flex items-center gap-1.5 text-[11px] text-slate-400 hover:text-slate-600 transition px-2.5 py-1.5 rounded-xl bg-white/80 backdrop-blur-sm border border-slate-100 shadow-sm"
        >
          <BookOpen size={11} />
          ログ
        </Link>
      </div>
    </div>
  );
}
