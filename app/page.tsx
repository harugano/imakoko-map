'use client';

import Link from 'next/link';
import { useMindMapStore } from '@/store/mindMapStore';
import { Map, BookOpen, Plus, ChevronRight, HelpCircle } from 'lucide-react';

function formatDate(iso: string) {
  const d = new Date(iso);
  return `${d.getFullYear()}年${d.getMonth() + 1}月${d.getDate()}日`;
}

export default function HomePage() {
  const logs = useMindMapStore((s) => s.logs);
  const nodes = useMindMapStore((s) => s.nodes);
  const recentLogs = logs.slice(0, 3);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-violet-50/30">
      {/* ナビゲーション */}
      <nav className="flex items-center justify-between px-6 py-4 border-b border-slate-100 bg-white/80 backdrop-blur-sm sticky top-0 z-10">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-full bg-violet-100 flex items-center justify-center">
            <span className="text-violet-600 text-xs font-bold">今</span>
          </div>
          <span className="font-semibold text-slate-700 text-sm">イマここ・マップ</span>
        </div>
        <div className="flex items-center gap-1">
          <Link href="/map" className="flex items-center gap-1.5 text-xs text-slate-500 hover:text-violet-600 transition px-3 py-1.5 rounded-lg hover:bg-violet-50">
            <Map size={13} />マップ
          </Link>
          <Link href="/logs" className="flex items-center gap-1.5 text-xs text-slate-500 hover:text-violet-600 transition px-3 py-1.5 rounded-lg hover:bg-violet-50">
            <BookOpen size={13} />ログ
          </Link>
          <Link href="/guide" className="flex items-center gap-1.5 text-xs text-slate-500 hover:text-violet-600 transition px-3 py-1.5 rounded-lg hover:bg-violet-50">
            <HelpCircle size={13} />使い方
          </Link>
        </div>
      </nav>

      <main className="max-w-2xl mx-auto px-6 py-12 space-y-12">
        {/* ヒーロー */}
        <div className="text-center space-y-5">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-violet-100 to-blue-100 shadow-sm mb-2">
            <span className="text-2xl">🗺️</span>
          </div>
          <h1 className="text-2xl font-bold text-slate-800 leading-tight">イマここ・マップ</h1>
          <p className="text-slate-500 text-sm leading-relaxed max-w-md mx-auto">
            自分の中にある声を、無理にひとつにまとめなくていい。<br />
            それぞれを隣に置いて眺めるうちに、<br />
            「今、私はここにいる」が少しずつ見えてくる。
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
            <Link href="/map" className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-2xl bg-violet-500 text-white text-sm font-medium hover:bg-violet-600 transition shadow-sm">
              <Map size={15} />マップをひらく
            </Link>
            <Link href="/logs" className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-2xl bg-white text-slate-600 text-sm font-medium hover:bg-slate-50 transition border border-slate-200 shadow-sm">
              <BookOpen size={15} />ログを見る
            </Link>
          </div>
        </div>

        {/* 現在のノード概要 */}
        {nodes.length > 0 && (
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-sm font-semibold text-slate-600">今マップにある声</h2>
              <Link href="/map" className="text-xs text-violet-500 hover:text-violet-600 transition flex items-center gap-0.5">
                すべて見る <ChevronRight size={12} />
              </Link>
            </div>
            <div className="flex flex-wrap gap-2">
              {nodes.map((node) => (
                <div key={node.id} className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs text-slate-600 border border-slate-200 shadow-sm" style={{ backgroundColor: node.color + '80' }}>
                  <span className="font-medium">{node.title}</span>
                  <span className="text-slate-400">{node.type}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* アプリの思想 */}
        <div className="grid sm:grid-cols-3 gap-4">
          {[
            { icon: '🫧', title: '混ざらないまま、隣にいる', body: '感情や思考を無理にまとめなくていい。それぞれの声を、ただ隣に置いてみましょう。' },
            { icon: '🌱', title: '安心の中で、少しだけ挑戦する', body: 'コンフォートゾーン、ラーニングゾーン、パニックゾーン。今いる場所を静かに見てみましょう。' },
            { icon: '✨', title: 'やさしさは循環する', body: '正解を押しつけず、伴走するアプリでありたい。あなたのペースで、あなたのまま。' },
          ].map((item) => (
            <div key={item.title} className="bg-white rounded-2xl border border-slate-100 px-4 py-5 shadow-sm">
              <div className="text-2xl mb-3">{item.icon}</div>
              <h3 className="text-xs font-semibold text-slate-700 mb-2">{item.title}</h3>
              <p className="text-xs text-slate-500 leading-relaxed">{item.body}</p>
            </div>
          ))}
        </div>

        {/* 最近のイマここログ */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-semibold text-slate-600">最近のイマここ</h2>
            {logs.length > 0 && (
              <Link href="/logs" className="text-xs text-violet-500 hover:text-violet-600 transition flex items-center gap-0.5">
                すべて見る <ChevronRight size={12} />
              </Link>
            )}
          </div>
          {recentLogs.length === 0 ? (
            <div className="bg-white rounded-2xl border border-slate-100 px-6 py-8 text-center shadow-sm">
              <div className="text-3xl mb-3">📭</div>
              <p className="text-sm text-slate-500">まだログがありません</p>
              <p className="text-xs text-slate-400 mt-1 mb-5">マップを使って「イマここ診断」をすると、ここに記録が残ります</p>
              <Link href="/map" className="inline-flex items-center gap-1.5 text-xs text-violet-500 hover:text-violet-600 transition">
                <Plus size={13} />マップをはじめる
              </Link>
            </div>
          ) : (
            <div className="space-y-3">
              {recentLogs.map((log) => (
                <div key={log.id} className="bg-white rounded-2xl border border-slate-100 px-5 py-4 shadow-sm">
                  <p className="text-[11px] text-slate-400 mb-1">{formatDate(log.date)}</p>
                  <p className="text-sm text-slate-700 font-medium leading-relaxed line-clamp-2">
                    {log.imakokoText || '（記録なし）'}
                  </p>
                  {log.nextTinyStep && (
                    <p className="text-[11px] text-slate-400 mt-2 line-clamp-1">次の一歩：{log.nextTinyStep}</p>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        <footer className="text-center pb-8">
          <p className="text-[10px] text-slate-300">混ざらないまま、隣にいる — NPO法人夢ノ森伴走者CUEの思想より</p>
        </footer>
      </main>
    </div>
  );
}
