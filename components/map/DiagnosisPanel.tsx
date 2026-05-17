'use client';

import { useState } from 'react';
import { useMindMapStore } from '@/store/mindMapStore';
import { diagnose, getZoneScores } from '@/lib/diagnosis';
import { getSuggestions } from '@/lib/suggestions';
import { X, Sparkles, Save } from 'lucide-react';

interface DiagnosisPanelProps {
  onClose: () => void;
  onSaveLog: (imakokoText: string, reflection: string, nextTinyStep: string) => void;
}

export default function DiagnosisPanel({ onClose, onSaveLog }: DiagnosisPanelProps) {
  const nodes = useMindMapStore((s) => s.nodes);
  const result = diagnose(nodes);
  const scores = getZoneScores(nodes);
  const suggestions = getSuggestions(nodes);

  const [imakokoText, setImakokoText] = useState('');
  const [reflection, setReflection] = useState('');
  const [nextTinyStep, setNextTinyStep] = useState('');
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    onSaveLog(imakokoText, reflection, nextTinyStep);
    setSaved(true);
  };

  const zoneTendencyColors: Record<string, string> = {
    'コンフォート寄り': '#BFDBFE',
    'ラーニング寄り': '#BBF7D0',
    'パニック寄り': '#FECACA',
    'バランス': '#DDD6FE',
    '探索中': '#FDE68A',
  };

  return (
    <div className="fixed inset-0 bg-black/20 backdrop-blur-sm z-50 flex items-end sm:items-center justify-center p-4">
      <div className="bg-white rounded-3xl shadow-xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between px-6 pt-6 pb-4 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <Sparkles size={16} className="text-violet-400" />
            <h2 className="text-base font-semibold text-slate-700">イマここ診断</h2>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600 transition-colors">
            <X size={18} />
          </button>
        </div>

        <div className="px-6 py-5 space-y-6">
          {/* 現在地 */}
          <div
            className="rounded-2xl p-4"
            style={{ backgroundColor: zoneTendencyColors[result.zoneTendency] || '#F3F4F6' }}
          >
            <div className="text-[10px] font-medium text-slate-500 mb-1">今いる場所</div>
            <div className="text-sm font-semibold text-slate-800 mb-2">{result.phase}</div>
            <div className="text-xs text-slate-600 leading-relaxed">{result.message}</div>
          </div>

          {/* ゾーンバランス */}
          <div>
            <div className="text-xs font-medium text-slate-500 mb-3">ゾーンの傾向</div>
            <div className="space-y-2">
              {[
                { label: '安心ゾーン', score: scores.comfortScore, color: '#BFDBFE' },
                { label: 'ラーニングゾーン', score: scores.challengeScore, color: '#BBF7D0' },
                { label: 'パニックゾーン', score: scores.panicScore, color: '#FECACA' },
              ].map(({ label, score, color }) => (
                <div key={label} className="flex items-center gap-3">
                  <span className="text-[11px] text-slate-500 w-28 shrink-0">{label}</span>
                  <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-700"
                      style={{ width: `${(score / 5) * 100}%`, backgroundColor: color }}
                    />
                  </div>
                </div>
              ))}
            </div>
            <p className="text-[10px] text-slate-400 mt-2 italic">
              ※ これは今この瞬間の傾向です。正確な答えではありません。
            </p>
          </div>

          {/* 今強く光っているもの */}
          {result.nearEmotions.length > 0 && (
            <div>
              <div className="text-xs font-medium text-slate-500 mb-2">今、強く光っているもの</div>
              <div className="flex flex-wrap gap-1.5">
                {result.nearEmotions.map((e) => (
                  <span
                    key={e}
                    className="text-xs px-3 py-1 bg-amber-50 text-amber-700 rounded-full border border-amber-200"
                  >
                    {e}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* 小さな一歩の提案 */}
          <div>
            <div className="text-xs font-medium text-slate-500 mb-2">小さな一歩のヒント</div>
            <div className="space-y-2">
              {suggestions.map((s, i) => (
                <div key={i} className="flex items-start gap-2.5 bg-slate-50 rounded-xl px-3 py-2.5">
                  <span className="text-base shrink-0">{s.icon}</span>
                  <p className="text-xs text-slate-600 leading-relaxed">{s.text}</p>
                </div>
              ))}
            </div>
          </div>

          {/* 今日のイマここ保存 */}
          {!saved ? (
            <div className="border-t border-slate-100 pt-5 space-y-4">
              <div className="text-xs font-medium text-slate-500">今日のイマここを残してみましょう</div>
              <div>
                <label className="text-[11px] text-slate-400 block mb-1">今の私は…（ひとことで）</label>
                <input
                  type="text"
                  value={imakokoText}
                  onChange={(e) => setImakokoText(e.target.value)}
                  placeholder="例：頑張りたい気持ちと休みたい気持ちが隣にいる"
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm text-slate-700 placeholder-slate-300 focus:outline-none focus:ring-2 focus:ring-violet-200 focus:border-violet-300 transition"
                />
              </div>
              <div>
                <label className="text-[11px] text-slate-400 block mb-1">今日気づいたこと（任意）</label>
                <textarea
                  value={reflection}
                  onChange={(e) => setReflection(e.target.value)}
                  placeholder="ゆっくり書いてみましょう…"
                  rows={2}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm text-slate-700 placeholder-slate-300 focus:outline-none focus:ring-2 focus:ring-violet-200 focus:border-violet-300 transition resize-none"
                />
              </div>
              <div>
                <label className="text-[11px] text-slate-400 block mb-1">次の小さな一歩（任意）</label>
                <input
                  type="text"
                  value={nextTinyStep}
                  onChange={(e) => setNextTinyStep(e.target.value)}
                  placeholder="5分だけ書き出す、誰かに話す…"
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm text-slate-700 placeholder-slate-300 focus:outline-none focus:ring-2 focus:ring-violet-200 focus:border-violet-300 transition"
                />
              </div>
              <button
                onClick={handleSave}
                disabled={!imakokoText.trim()}
                className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-violet-500 text-white text-sm font-medium hover:bg-violet-600 transition disabled:opacity-40 disabled:cursor-not-allowed"
              >
                <Save size={14} />
                今日のイマこことして保存する
              </button>
            </div>
          ) : (
            <div className="border-t border-slate-100 pt-5 text-center">
              <div className="text-2xl mb-2">✨</div>
              <p className="text-sm text-slate-600 font-medium">保存できました</p>
              <p className="text-xs text-slate-400 mt-1">ログ画面から振り返ることができます</p>
              <button
                onClick={onClose}
                className="mt-4 w-full py-2.5 rounded-xl border border-slate-200 text-sm text-slate-500 hover:bg-slate-50 transition"
              >
                マップにもどる
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
