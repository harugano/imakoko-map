'use client';

import { memo, useState } from 'react';
import { Handle, Position, NodeProps } from 'reactflow';
import { MindNode, ZONE_COLORS } from '@/types';
import { Pencil, Trash2, CheckSquare, Square } from 'lucide-react';

interface MindNodeData extends MindNode {
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
  isSelected: boolean;
  onToggleSelect: (id: string) => void;
  selectMode: boolean;
}

function IntensityDots({ value }: { value: number }) {
  return (
    <div className="flex gap-0.5 mt-1">
      {Array.from({ length: 5 }).map((_, i) => (
        <div
          key={i}
          className={`w-1.5 h-1.5 rounded-full transition-opacity ${
            i < value ? 'opacity-100' : 'opacity-20'
          }`}
          style={{ backgroundColor: '#6B7280' }}
        />
      ))}
    </div>
  );
}

function MindNodeComponent({ data }: NodeProps<MindNodeData>) {
  const [hovered, setHovered] = useState(false);
  const zoneColor = ZONE_COLORS[data.zone];

  return (
    <div
      className="relative group"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <Handle
        type="target"
        position={Position.Top}
        className="!w-3 !h-3 !bg-slate-400 !border-2 !border-white opacity-0 group-hover:opacity-100 transition-opacity"
      />

      <div
        className={`
          relative min-w-[120px] max-w-[180px] rounded-2xl px-3 py-2.5 shadow-sm border-2 transition-all duration-200 cursor-pointer
          ${data.isSelected ? 'ring-2 ring-violet-400 ring-offset-2 scale-105' : ''}
          ${hovered ? 'shadow-md' : ''}
        `}
        style={{
          backgroundColor: data.color || '#F3F4F6',
          borderColor: zoneColor,
        }}
      >
        {/* ゾーンインジケーター */}
        <div
          className="absolute top-1 right-1 text-[9px] px-1.5 py-0.5 rounded-full font-medium"
          style={{ backgroundColor: zoneColor, color: '#374151' }}
        >
          {data.zone}
        </div>

        {/* タイプバッジ */}
        <div className="text-[10px] text-slate-500 font-medium mb-0.5">{data.type}</div>

        {/* タイトル */}
        <div className="text-sm font-semibold text-slate-800 leading-tight pr-6">
          {data.title}
        </div>

        {/* 強さドット */}
        <IntensityDots value={data.intensity} />

        {/* セレクトモード */}
        {data.selectMode && (
          <button
            className="absolute bottom-1.5 right-1.5 text-violet-500"
            onClick={(e) => { e.stopPropagation(); data.onToggleSelect(data.id); }}
          >
            {data.isSelected ? <CheckSquare size={14} /> : <Square size={14} />}
          </button>
        )}

        {/* ホバーアクション */}
        {hovered && !data.selectMode && (
          <div className="absolute -top-8 left-0 flex gap-1 bg-white rounded-lg shadow-md px-1.5 py-1 border border-slate-100 z-10">
            <button
              className="text-slate-400 hover:text-violet-500 transition-colors p-0.5"
              onClick={(e) => { e.stopPropagation(); data.onEdit(data.id); }}
              title="編集"
            >
              <Pencil size={13} />
            </button>
            <button
              className="text-slate-400 hover:text-rose-400 transition-colors p-0.5"
              onClick={(e) => { e.stopPropagation(); data.onDelete(data.id); }}
              title="削除"
            >
              <Trash2 size={13} />
            </button>
          </div>
        )}
      </div>

      <Handle
        type="source"
        position={Position.Bottom}
        className="!w-3 !h-3 !bg-slate-400 !border-2 !border-white opacity-0 group-hover:opacity-100 transition-opacity"
      />
    </div>
  );
}

export default memo(MindNodeComponent);
