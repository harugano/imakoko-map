'use client';

import { memo, useState } from 'react';
import { EdgeProps, getBezierPath, EdgeLabelRenderer } from 'reactflow';
import { useMindMapStore } from '@/store/mindMapStore';
import { RELATION_LABELS, RelationType } from '@/types';
import { X } from 'lucide-react';

function CustomEdge({
  id,
  sourceX,
  sourceY,
  targetX,
  targetY,
  sourcePosition,
  targetPosition,
  data,
}: EdgeProps) {
  const [showMenu, setShowMenu] = useState(false);
  const updateEdge = useMindMapStore((s) => s.updateEdge);
  const deleteEdge = useMindMapStore((s) => s.deleteEdge);

  const [edgePath, labelX, labelY] = getBezierPath({
    sourceX,
    sourceY,
    sourcePosition,
    targetX,
    targetY,
    targetPosition,
  });

  const label: RelationType = data?.label || 'まだ分からない';

  const labelColors: Record<RelationType, string> = {
    '近い': '#BBF7D0',
    '遠い': '#E5E7EB',
    '矛盾している': '#FECACA',
    '支えている': '#BFDBFE',
    '怖い': '#FCA5A5',
    '気になる': '#FDE68A',
    'まだ分からない': '#F3F4F6',
  };

  return (
    <>
      <path
        id={id}
        className="react-flow__edge-path"
        d={edgePath}
        strokeWidth={1.5}
        stroke="#94A3B8"
        strokeDasharray="5,4"
        fill="none"
      />
      <EdgeLabelRenderer>
        <div
          style={{
            position: 'absolute',
            transform: `translate(-50%, -50%) translate(${labelX}px,${labelY}px)`,
            pointerEvents: 'all',
          }}
          className="nodrag nopan"
        >
          <button
            className="text-[10px] px-2 py-0.5 rounded-full border border-slate-200 shadow-sm font-medium text-slate-600 hover:shadow-md transition-all whitespace-nowrap"
            style={{ backgroundColor: labelColors[label] || '#F3F4F6' }}
            onClick={() => setShowMenu(!showMenu)}
          >
            {label}
          </button>

          {showMenu && (
            <div className="absolute top-6 left-1/2 -translate-x-1/2 bg-white rounded-xl shadow-lg border border-slate-100 p-2 z-50 w-40">
              <div className="flex items-center justify-between mb-1.5 px-1">
                <span className="text-[10px] text-slate-400 font-medium">関係性を変える</span>
                <button
                  className="text-slate-400 hover:text-rose-400"
                  onClick={() => { deleteEdge(id); setShowMenu(false); }}
                  title="つながりを削除"
                >
                  <X size={11} />
                </button>
              </div>
              {RELATION_LABELS.map((rel) => (
                <button
                  key={rel}
                  className={`w-full text-left text-xs px-2 py-1 rounded-lg hover:bg-slate-50 transition-colors ${
                    rel === label ? 'font-semibold text-violet-600' : 'text-slate-600'
                  }`}
                  onClick={() => { updateEdge(id, rel); setShowMenu(false); }}
                >
                  {rel}
                </button>
              ))}
            </div>
          )}
        </div>
      </EdgeLabelRenderer>
    </>
  );
}

export default memo(CustomEdge);
