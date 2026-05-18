'use client';

import Link from 'next/link';
import { useMindMapStore } from '@/store/mindMapStore';
import { ReflectionLog } from '@/types';
import { Home, Map, Trash2, ChevronDown, ChevronUp, HelpCircle } from 'lucide-react';
import { useState } from 'react';

function formatDate(iso: string) {
  const d = new Date(iso);
  return `${d.getFullYear()}年${d.getMonth() + 1}月${d.getDate()}日 ${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
}

function ScoreBar({ label, score, color }: { label: string; score: number; color: string }) {
  return (
    <div className="flex items-center gap-2">
      <span className="text-[10px] text-slate-400 w-20 shrink-0">{label}</span>
      <div className="flex-1 h-1.5 bg-slate-100 rounded-full overflow-hidden">
        <div className="h-full rounded-full" style={{ width: `${(score / 5) * 100}%`, backgroundColor: color }} />
      </div>
      <span className="text-[10px] text-slate-400 w-4 text-right">{score}</span>
    </div>
  );
}

function LogCard({ log, onDelete }: { log: ReflectionLog; onDelete: () => void }) {
  const [open, setOpen] = useState(false);
  const nodes = useMindMapStore((s) => s.nodes);
  const relatedNodes = nodes.filter((n) => log.selectedNodeIds.includes(n.id));

  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
      <button
        className="w-full text-left px-5 py-4 flex items-start justify-between gap-3 hover:bg-slate-50/50 transition"
        onClick={() => setOpen(!open)}
      >
        <div className="flex-1 min-w-0">
          <p className="text-[11px] text-slate-400 mb-1">{formatDate(log.date)}</p>
          <p className="text-sm text-slate-700 font-medium leading-relaxed line-clamp-2">
            {log.imakokoText || '（イマここの記録なし）'}
          </p>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <div className="flex gap-1">
            {[
              { score: log.comfortScore, color: '#BFDBFE', label: '安' },
              { score: log.challengeScore, color: '#BBF7D0', label: '挑' },
              { score: log.panicScore, color: '#FECACA', label: 'パ' },
            ].map(({ score, color, label }) =>
              score > 0 ? (
                <div key={label} className="w-5 h-5 rounded-full flex items-center justify-center text-[8px] font-bold text-slate-600" style={{ backgroundColor: color }} title={label}>
                  {score}
                </div>
              ) : null
            )}
          </div>
          {open ? <ChevronUp size={14} className="text-slate-300" /> : <ChevronDown size={14} className="text-slate-300" />}
        </div>
      </button>

      {open && (
        <div className="px-5 pb-5 space-y-4 border-t border-slate-50">
          {/* ゾーンスコア */}
          <div className="pt-4 space-y-1.5">
            <p className="text-[11px] font-medium text-slate-500 mb-2">ゾーンの傾向</p>
            <ScoreBar label="安心ゾーン" score={log.comfortScore} color="#BFDBFE" />
            <ScoreBar label="ラーニングゾーン" score={log.challengeScore} color="#BBF7D0" />
            <ScoreBar label="パニックゾーン" score={log.panicScore} color="#FECACA" />
          </div>

          {/* 関連ノード */}
          {relatedNodes.length > 0 && (
            <div>
              <p className="text-[11px] font-medium text-slate-500 mb-2">このときの声</p>
              <div className="flex flex-wrap gap-1.5">
                {relatedNodes.map((n) => (
                  <span key={n.id} className="text-[10px] px-2.5 py-1 rounded-full text-slate-600 border border-slate-200" style={{ backgroundColor: n.color + '80' }}>
                    {n.title}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* 気づき */}
          {log.reflection && (
            <div>
              <p className="text-[11px] font-medium text-slate-500 mb-1">気づいたこと</p>
              <p className="text-xs text-slate-600 leading-relaxed bg-slate-50 rounded-xl px-3 py-2">
                {log.reflection}
              </p>
            </div>
          )}

          {/* 次の一歩 */}
          {log.nextTinyStep && (
            <div>
              <p className="text-[11px] font-medium text-slate-500 mb-1">次の小さな一歩</p>
              <p className="text-xs text-slate-600 leading-relaxed bg-green-50 rounded-xl px-3 py-2">
                🌱 {log.nextTinyStep}
              </p>
            </div>
          )}

          {/* 削除 */}
          <div className="flex justify-end pt-1">
            <button
              onClick={(e) => { e.stopPropagation(); if (window.confirm('このログを削除しますか？')) onDelete(); }}
              className="flex items-center gap-1 text-[10px] text-slate-300 hover:text-rose-400 transition"
            >
              <Trash2 size={11} />削除
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default function LogsPage() {
  const logs = useMindMapStore((s) => s.logs);
  const deleteLog = useMindMapStore((s) => s.deleteLog);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-violet-50/30">
      <nav className="flex items-center justify-between px-6 py-4 border-b border-slate-100 bg-white/80 backdrop-blur-sm sticky top-0 z-10">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-full bg-violet-100 flex items-center justify-center">
            <span className="text-violet-600 text-xs font-bold">今</span>
          </div>
          <span className="font-semibold text-slate-700 text-sm">イマここ・ログ</span>
        </div>
        <div className="flex items-center gap-1">
          <Link href="/" className="flex items-center gap-1.5 text-xs text-slate-500 hover:text-violet-600 transition px-3 py-1.5 rounded-lg hover:bg-violet-50">
            <Home size={13} />ホーム
          </Link>
          <Link href="/map" className="flex items-center gap-1.5 text-xs text-slate-500 hover:text-violet-600 transition px-3 py-1.5 rounded-lg hover:bg-violet-50">
            <Map size={13} />マップ
          </Link>
          <Link href="/guide" className="flex items-center gap-1.5 text-xs text-slate-500 hover:text-violet-600 transition px-3 py-1.5 rounded-lg hover:bg-violet-50">
            <HelpCircle size={13} />使い方
          </Link>
        </div>
      </nav>

      <main className="max-w-2xl mx-auto px-6 py-10 space-y-6">
        <div>
          <h1 className="text-lg font-bold text-slate-800 mb-1">イマここ・ログ</h1>
          <p className="text-xs text-slate-400 leading-relaxed">
            過去の「今、私はここにいる」を振り返ってみましょう。<br />
            変化に気づくことも、また一つの発見です。
          </p>
        </div>

        {logs.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-100 px-6 py-12 text-center shadow-sm">
            <div className="text-4xl mb-4">🌱</div>
            <p className="text-sm text-slate-500 mb-1">まだログがありません</p>
            <p className="text-xs text-slate-400 mb-6">
              マップで「イマここ診断」や「混ざらないまま、隣にいる」モードを使うと、ここに記録が残ります。
            </p>
            <Link href="/map" className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-violet-500 text-white text-sm font-medium hover:bg-violet-600 transition">
              <Map size={14} />マップをひらく
            </Link>
          </div>
        ) : (
          <div className="space-y-3">
            <p className="text-xs text-slate-400">{logs.length}件のイマここ</p>
            {logs.map((log) => (
              <LogCard key={log.id} log={log} onDelete={() => deleteLog(log.id)} />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
