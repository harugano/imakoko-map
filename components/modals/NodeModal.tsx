'use client';

import { useState, useEffect } from 'react';
import { MindNode, NodeType, ZoneType, NODE_TYPE_LABELS, ZONE_LABELS, NODE_TYPE_COLORS } from '@/types';
import { X } from 'lucide-react';

interface NodeModalProps {
  node?: MindNode | null;
  onSave: (data: Omit<MindNode, 'id' | 'createdAt' | 'updatedAt'>) => void;
  onClose: () => void;
}

const PRESET_COLORS = [
  '#FDE68A', '#BFDBFE', '#BBF7D0', '#C4B5FD', '#FBCFE8',
  '#FED7AA', '#D1D5DB', '#A7F3D0', '#FCA5A5', '#F0ABFC',
];

export default function NodeModal({ node, onSave, onClose }: NodeModalProps) {
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [type, setType] = useState<NodeType>('未分類');
  const [color, setColor] = useState('#F3F4F6');
  const [intensity, setIntensity] = useState<1|2|3|4|5>(3);
  const [zone, setZone] = useState<ZoneType>('未設定');

  useEffect(() => {
    if (node) {
      setTitle(node.title);
      setBody(node.body);
      setType(node.type);
      setColor(node.color);
      setIntensity(node.intensity);
      setZone(node.zone);
    }
  }, [node]);

  // typeが変わったらそのタイプのデフォルト色を適用
  useEffect(() => {
    if (!node) {
      setColor(NODE_TYPE_COLORS[type]);
    }
  }, [type, node]);

  const handleSave = () => {
    if (!title.trim()) return;
    onSave({
      title: title.trim(),
      body: body.trim(),
      type,
      color,
      intensity,
      zone,
      position: node?.position ?? { x: 200 + Math.random() * 300, y: 200 + Math.random() * 200 },
    });
    onClose();
  };

  const zoneInfo: Record<ZoneType, string> = {
    '安心': '落ち着いていられる場所',
    '挑戦': '少し背伸びする場所',
    'パニック': '怖さや混乱がある場所',
    '未設定': 'まだ分からない',
  };

  return (
    <div className="fixed inset-0 bg-black/20 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl shadow-xl w-full max-w-md max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between px-6 pt-6 pb-4 border-b border-slate-100">
          <h2 className="text-base font-semibold text-slate-700">
            {node ? 'ノードを編集する' : '声を置いてみる'}
          </h2>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600 transition-colors">
            <X size={18} />
          </button>
        </div>

        <div className="px-6 py-5 space-y-5">
          {/* タイトル */}
          <div>
            <label className="block text-xs font-medium text-slate-500 mb-1.5">
              ひとことで表すと
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="例：頑張りたい、休みたい…"
              className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-700 placeholder-slate-300 focus:outline-none focus:ring-2 focus:ring-violet-200 focus:border-violet-300 transition"
            />
          </div>

          {/* タイプ */}
          <div>
            <label className="block text-xs font-medium text-slate-500 mb-1.5">
              この声の種類
            </label>
            <div className="flex flex-wrap gap-1.5">
              {NODE_TYPE_LABELS.map((t) => (
                <button
                  key={t}
                  onClick={() => setType(t)}
                  className={`text-xs px-2.5 py-1 rounded-full border transition-all ${
                    type === t
                      ? 'border-violet-400 bg-violet-50 text-violet-700 font-medium'
                      : 'border-slate-200 text-slate-500 hover:border-slate-300'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          {/* 色 */}
          <div>
            <label className="block text-xs font-medium text-slate-500 mb-1.5">
              感覚的な色
            </label>
            <div className="flex flex-wrap gap-2">
              {PRESET_COLORS.map((c) => (
                <button
                  key={c}
                  onClick={() => setColor(c)}
                  className={`w-7 h-7 rounded-full border-2 transition-transform ${
                    color === c ? 'border-slate-600 scale-110' : 'border-transparent hover:scale-105'
                  }`}
                  style={{ backgroundColor: c }}
                />
              ))}
              <div className="flex items-center gap-1.5">
                <input
                  type="color"
                  value={color}
                  onChange={(e) => setColor(e.target.value)}
                  className="w-7 h-7 rounded-full border-0 cursor-pointer"
                  title="カスタムカラー"
                />
                <span className="text-[10px] text-slate-400">自由に選ぶ</span>
              </div>
            </div>
          </div>

          {/* 強さ */}
          <div>
            <label className="block text-xs font-medium text-slate-500 mb-1.5">
              今の強さ（1 = かすか、5 = 強く）
            </label>
            <div className="flex gap-2">
              {([1, 2, 3, 4, 5] as const).map((v) => (
                <button
                  key={v}
                  onClick={() => setIntensity(v)}
                  className={`w-9 h-9 rounded-full text-sm font-medium border-2 transition-all ${
                    intensity === v
                      ? 'bg-violet-100 border-violet-400 text-violet-700'
                      : 'border-slate-200 text-slate-400 hover:border-slate-300'
                  }`}
                >
                  {v}
                </button>
              ))}
            </div>
          </div>

          {/* ゾーン */}
          <div>
            <label className="block text-xs font-medium text-slate-500 mb-1.5">
              今いるゾーン
            </label>
            <div className="grid grid-cols-2 gap-2">
              {ZONE_LABELS.map((z) => (
                <button
                  key={z}
                  onClick={() => setZone(z)}
                  className={`text-left rounded-xl border px-3 py-2 transition-all ${
                    zone === z
                      ? 'border-violet-400 bg-violet-50'
                      : 'border-slate-200 hover:border-slate-300 bg-slate-50'
                  }`}
                >
                  <div className={`text-xs font-semibold ${zone === z ? 'text-violet-700' : 'text-slate-600'}`}>
                    {z}
                  </div>
                  <div className="text-[10px] text-slate-400 mt-0.5">{zoneInfo[z]}</div>
                </button>
              ))}
            </div>
          </div>

          {/* 詳細メモ */}
          <div>
            <label className="block text-xs font-medium text-slate-500 mb-1.5">
              もう少し書いてみると（任意）
            </label>
            <textarea
              value={body}
              onChange={(e) => setBody(e.target.value)}
              placeholder="この声は、何を伝えようとしているのかな…"
              rows={3}
              className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-700 placeholder-slate-300 focus:outline-none focus:ring-2 focus:ring-violet-200 focus:border-violet-300 transition resize-none"
            />
          </div>
        </div>

        <div className="px-6 pb-6 flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-500 hover:bg-slate-50 transition"
          >
            もどる
          </button>
          <button
            onClick={handleSave}
            disabled={!title.trim()}
            className="flex-1 py-2.5 rounded-xl bg-violet-500 text-white text-sm font-medium hover:bg-violet-600 transition disabled:opacity-40 disabled:cursor-not-allowed"
          >
            {node ? '更新する' : '置いてみる'}
          </button>
        </div>
      </div>
    </div>
  );
}
