'use client';

import { useState } from 'react';
import { MindNode } from '@/types';
import { X, ChevronDown, ChevronUp } from 'lucide-react';

interface MixedModePanelProps {
  selectedNodes: MindNode[];
  onClose: () => void;
  onSave: (imakokoText: string) => void;
}

const REFLECTIVE_QUESTIONS = [
  'この声は、何を守ろうとしているのかな？',
  'この声は、何を怖がっているのかな？',
  'この声はどんな優しさを持っているのかな？',
  '今は近づけたい？それとも少し距離を置きたい？',
];

function NodeReflection({ node }: { node: MindNode }) {
  const [open, setOpen] = useState(true);
  const [answers, setAnswers] = useState<string[]>(Array(4).fill(''));

  return (
    <div
      className="rounded-2xl border-2 overflow-hidden"
      style={{ borderColor: node.color }}
    >
      <button
        className="w-full flex items-center justify-between px-4 py-3 text-left"
        style={{ backgroundColor: `${node.color}40` }}
        onClick={() => setOpen(!open)}
      >
        <div>
          <span className="text-[10px] font-medium text-slate-500">{node.type}</span>
          <p className="text-sm font-semibold text-slate-800">{node.title}</p>
        </div>
        {open ? <ChevronUp size={14} className="text-slate-400" /> : <ChevronDown size={14} className="text-slate-400" />}
      </button>

      {open && (
        <div className="px-4 pb-4 pt-2 bg-white space-y-3">
          {node.body && (
            <p className="text-xs text-slate-500 italic bg-slate-50 rounded-lg px-3 py-2">
              「{node.body}」
            </p>
          )}
          {REFLECTIVE_QUESTIONS.map((q, i) => (
            <div key={i}>
              <label className="text-[11px] text-slate-500 block mb-1">{q}</label>
              <input
                type="text"
                value={answers[i]}
                onChange={(e) => {
                  const next = [...answers];
                  next[i] = e.target.value;
                  setAnswers(next);
                }}
                placeholder="思いついたまま書いてみて…"
                className="w-full rounded-lg border border-slate-200 px-3 py-1.5 text-xs text-slate-700 placeholder-slate-300 focus:outline-none focus:ring-1 focus:ring-violet-200 focus:border-violet-300 transition"
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default function MixedModePanel({ selectedNodes, onClose, onSave }: MixedModePanelProps) {
  const [imakokoText, setImakokoText] = useState('');
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    if (!imakokoText.trim()) return;
    onSave(imakokoText);
    setSaved(true);
  };

  if (selectedNodes.length === 0) {
    return (
      <div className="fixed inset-0 bg-black/20 backdrop-blur-sm z-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-3xl shadow-xl w-full max-w-md p-8 text-center">
          <div className="text-3xl mb-3">🫧</div>
          <p className="text-sm text-slate-600 mb-1">ノードが選択されていません</p>
          <p className="text-xs text-slate-400 mb-6">マップ上でノードを選択してから起動してください</p>
          <button
            onClick={onClose}
            className="w-full py-2.5 rounded-xl border border-slate-200 text-sm text-slate-500 hover:bg-slate-50 transition"
          >
            もどる
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-black/20 backdrop-blur-sm z-50 flex items-end sm:items-center justify-center p-4">
      <div className="bg-white rounded-3xl shadow-xl w-full max-w-lg max-h-[92vh] overflow-y-auto">
        {/* ヘッダー */}
        <div className="sticky top-0 bg-white/95 backdrop-blur-sm flex items-center justify-between px-6 pt-6 pb-4 border-b border-slate-100 z-10">
          <div>
            <h2 className="text-base font-semibold text-slate-700">混ざらないまま、隣にいる</h2>
            <p className="text-[11px] text-slate-400 mt-0.5">
              {selectedNodes.length}つの声を、並べて眺めてみましょう
            </p>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600 transition-colors">
            <X size={18} />
          </button>
        </div>

        <div className="px-6 py-5 space-y-4">
          {/* 思想説明 */}
          <div className="bg-violet-50 rounded-2xl px-4 py-3 border border-violet-100">
            <p className="text-xs text-violet-700 leading-relaxed">
              それぞれの声を、無理にひとつにまとめなくて大丈夫です。<br />
              ただ、隣に並べて眺めてみましょう。距離が見えてきます。
            </p>
          </div>

          {/* ノードごとの内省 */}
          <div className="space-y-3">
            {selectedNodes.map((node) => (
              <NodeReflection key={node.id} node={node} />
            ))}
          </div>

          {/* 「声たちの距離」ビジュアル */}
          <div className="bg-slate-50 rounded-2xl px-4 py-4">
            <p className="text-[11px] text-slate-400 mb-3 text-center">声たちの並び</p>
            <div className="flex flex-wrap gap-3 justify-center">
              {selectedNodes.map((node, i) => (
                <div key={node.id} className="flex items-center gap-2">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center text-[10px] font-medium text-slate-700 shadow-sm"
                    style={{ backgroundColor: node.color }}
                    title={node.title}
                  >
                    {node.title.slice(0, 2)}
                  </div>
                  {i < selectedNodes.length - 1 && (
                    <span className="text-slate-300 text-xs">‥</span>
                  )}
                </div>
              ))}
            </div>
            <p className="text-[10px] text-slate-400 text-center mt-2">混ざらないまま、隣にいる</p>
          </div>

          {/* 今日のイマここ */}
          {!saved ? (
            <div className="border-t border-slate-100 pt-4 space-y-3">
              <div>
                <label className="text-xs font-medium text-slate-500 block mb-1.5">
                  今日のイマここを、ひとことで残してみましょう
                </label>
                <textarea
                  value={imakokoText}
                  onChange={(e) => setImakokoText(e.target.value)}
                  placeholder={`例：今の私は、「${selectedNodes[0]?.title || '〇〇'}」と「${selectedNodes[1]?.title || '〇〇'}」が混ざらないまま隣にいる場所にいる。`}
                  rows={3}
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-700 placeholder-slate-300 focus:outline-none focus:ring-2 focus:ring-violet-200 focus:border-violet-300 transition resize-none"
                />
              </div>
              <button
                onClick={handleSave}
                disabled={!imakokoText.trim()}
                className="w-full py-3 rounded-xl bg-violet-500 text-white text-sm font-medium hover:bg-violet-600 transition disabled:opacity-40 disabled:cursor-not-allowed"
              >
                今日のイマこことして保存する
              </button>
            </div>
          ) : (
            <div className="border-t border-slate-100 pt-4 text-center">
              <div className="text-2xl mb-2">🌿</div>
              <p className="text-sm text-slate-600 font-medium">保存できました</p>
              <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                急がなくて大丈夫です。<br />また来たいときに来てください。
              </p>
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
