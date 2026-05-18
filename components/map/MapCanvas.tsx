'use client';

import { useCallback, useState, useRef } from 'react';
import ReactFlow, {
  Background,
  Controls,
  MiniMap,
  useNodesState,
  useEdgesState,
  addEdge,
  Connection,
  Edge,
  Node,
  ReactFlowProvider,
  NodeTypes,
  EdgeTypes,
  useReactFlow,
} from 'reactflow';
import 'reactflow/dist/style.css';

import { useMindMapStore } from '@/store/mindMapStore';
import { MindNode, MindEdge, RelationType } from '@/types';
import MindNodeComponent from './MindNodeComponent';
import CustomEdge from './CustomEdge';
import NodeModal from '@/components/modals/NodeModal';
import DiagnosisPanel from './DiagnosisPanel';
import MixedModePanel from './MixedModePanel';
import { Plus, Sparkles, Users, RotateCcw, HelpCircle, Home, BookOpen } from 'lucide-react';
import Link from 'next/link';
import { diagnose } from '@/lib/diagnosis';
import { getZoneScores } from '@/lib/diagnosis';

const nodeTypes: NodeTypes = { mindNode: MindNodeComponent };
const edgeTypes: EdgeTypes = { custom: CustomEdge };

function toRFNodes(
  mindNodes: MindNode[],
  onEdit: (id: string) => void,
  onDelete: (id: string) => void,
  selectedIds: string[],
  onToggleSelect: (id: string) => void,
  selectMode: boolean
): Node[] {
  return mindNodes.map((n) => ({
    id: n.id,
    type: 'mindNode',
    position: n.position,
    data: {
      ...n,
      onEdit,
      onDelete,
      isSelected: selectedIds.includes(n.id),
      onToggleSelect,
      selectMode,
    },
  }));
}

function toRFEdges(mindEdges: MindEdge[]): Edge[] {
  return mindEdges.map((e) => ({
    id: e.id,
    source: e.source,
    target: e.target,
    type: 'custom',
    data: { label: e.label },
  }));
}

function MapFlow() {
  const storeNodes = useMindMapStore((s) => s.nodes);
  const storeEdges = useMindMapStore((s) => s.edges);
  const storeLogs = useMindMapStore((s) => s.logs);
  const { addNode, updateNode, deleteNode, moveNode, addEdge: storeAddEdge, addLog, resetToInitial } = useMindMapStore();

  const [editingNode, setEditingNode] = useState<MindNode | null>(null);
  const [showNodeModal, setShowNodeModal] = useState(false);
  const [showDiagnosis, setShowDiagnosis] = useState(false);
  const [showMixed, setShowMixed] = useState(false);
  const [selectMode, setSelectMode] = useState(false);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  const { getViewport } = useReactFlow();

  // React Flow controlled state (derived from store)
  const rfNodes = toRFNodes(storeNodes, handleEdit, handleDelete, selectedIds, handleToggleSelect, selectMode);
  const rfEdges = toRFEdges(storeEdges);

  function handleEdit(id: string) {
    const node = storeNodes.find((n) => n.id === id);
    if (node) { setEditingNode(node); setShowNodeModal(true); }
  }

  function handleDelete(id: string) {
    if (window.confirm('このノードを削除しますか？')) deleteNode(id);
  }

  function handleToggleSelect(id: string) {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  }

  const onConnect = useCallback(
    (connection: Connection) => {
      if (!connection.source || !connection.target) return;
      storeAddEdge({ source: connection.source, target: connection.target, label: 'まだ分からない' });
    },
    [storeAddEdge]
  );

  const onNodeDragStop = useCallback(
    (_: React.MouseEvent, node: Node) => {
      moveNode(node.id, node.position);
    },
    [moveNode]
  );

  const handleSaveNode = (data: Omit<MindNode, 'id' | 'createdAt' | 'updatedAt'>) => {
    if (editingNode) {
      updateNode(editingNode.id, data);
    } else {
      const vp = getViewport();
      addNode({
        ...data,
        position: {
          x: (window.innerWidth / 2 - vp.x) / vp.zoom + (Math.random() - 0.5) * 100,
          y: (window.innerHeight / 2 - vp.y) / vp.zoom + (Math.random() - 0.5) * 80,
        },
      });
    }
    setEditingNode(null);
    setShowNodeModal(false);
  };

  const handleSaveLog = (imakokoText: string, reflection: string, nextTinyStep: string) => {
    const scores = getZoneScores(storeNodes);
    addLog({
      date: new Date().toISOString(),
      imakokoText,
      selectedNodeIds: storeNodes.map((n) => n.id),
      comfortScore: scores.comfortScore,
      challengeScore: scores.challengeScore,
      panicScore: scores.panicScore,
      reflection,
      nextTinyStep,
    });
  };

  const handleSaveMixed = (imakokoText: string) => {
    const scores = getZoneScores(storeNodes);
    addLog({
      date: new Date().toISOString(),
      imakokoText,
      selectedNodeIds: selectedIds,
      comfortScore: scores.comfortScore,
      challengeScore: scores.challengeScore,
      panicScore: scores.panicScore,
      reflection: '',
      nextTinyStep: '',
    });
  };

  const selectedNodes = storeNodes.filter((n) => selectedIds.includes(n.id));
  const diagnosis = diagnose(storeNodes);

  return (
    <div className="w-full h-screen relative bg-slate-50">
      <ReactFlow
        nodes={rfNodes}
        edges={rfEdges}
        onConnect={onConnect}
        onNodeDragStop={onNodeDragStop}
        nodeTypes={nodeTypes}
        edgeTypes={edgeTypes}
        fitView
        fitViewOptions={{ padding: 0.2 }}
        minZoom={0.3}
        maxZoom={2}
        deleteKeyCode={null}
        className="bg-gradient-to-br from-slate-50 to-violet-50/30"
      >
        <Background color="#E2E8F0" gap={28} size={1} />
        <Controls className="!bottom-6 !right-6 !left-auto !top-auto" showInteractive={false} />
        <MiniMap
          nodeColor={(n) => (n.data as MindNode).color || '#E5E7EB'}
          maskColor="rgba(255,255,255,0.7)"
          className="!bottom-6 !left-6 !top-auto rounded-xl overflow-hidden shadow-sm border border-slate-200"
          style={{ width: 140, height: 90 }}
        />
      </ReactFlow>

      {/* トップバー */}
      <div className="absolute top-4 left-1/2 -translate-x-1/2 flex items-center gap-2 z-10">
        <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-sm border border-slate-100 px-4 py-2 flex items-center gap-3">
          <span className="text-sm font-semibold text-slate-700">イマここ・マップ</span>
          <span className="text-[11px] text-slate-400 bg-slate-50 px-2 py-0.5 rounded-full">
            {storeNodes.length}個の声
          </span>
          <div className="flex items-center gap-1 border-l border-slate-100 pl-3">
            <Link href="/" className="flex items-center gap-1 text-[11px] text-slate-400 hover:text-violet-500 transition px-1.5 py-1 rounded-lg hover:bg-violet-50">
              <Home size={11} />ホーム
            </Link>
            <Link href="/logs" className="flex items-center gap-1 text-[11px] text-slate-400 hover:text-violet-500 transition px-1.5 py-1 rounded-lg hover:bg-violet-50">
              <BookOpen size={11} />ログ
            </Link>
            <Link href="/guide" className="flex items-center gap-1 text-[11px] text-slate-400 hover:text-violet-500 transition px-1.5 py-1 rounded-lg hover:bg-violet-50">
              <HelpCircle size={11} />使い方
            </Link>
          </div>
        </div>
      </div>

      {/* 現在地ヒント */}
      {storeNodes.length > 0 && (
        <div className="absolute top-4 right-4 z-10 max-w-[200px]">
          <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-sm border border-slate-100 px-3 py-2">
            <p className="text-[9px] text-slate-400 mb-0.5">今いる場所かもしれない</p>
            <p className="text-[11px] text-slate-600 font-medium">{diagnosis.phase}</p>
          </div>
        </div>
      )}

      {/* 左サイドツールバー */}
      <div className="absolute left-4 top-1/2 -translate-y-1/2 z-10 flex flex-col gap-2">
        <button
          onClick={() => { setEditingNode(null); setShowNodeModal(true); }}
          className="w-10 h-10 rounded-2xl bg-violet-500 text-white shadow-md hover:bg-violet-600 transition flex items-center justify-center"
          title="声を置く"
        >
          <Plus size={18} />
        </button>

        <button
          onClick={() => setShowDiagnosis(true)}
          className="w-10 h-10 rounded-2xl bg-white text-violet-500 shadow-md hover:bg-violet-50 transition border border-violet-100 flex items-center justify-center"
          title="イマここ診断"
        >
          <Sparkles size={16} />
        </button>

        <button
          onClick={() => {
            if (selectMode && selectedIds.length > 0) {
              setShowMixed(true);
            } else {
              setSelectMode(!selectMode);
              if (selectMode) setSelectedIds([]);
            }
          }}
          className={`w-10 h-10 rounded-2xl shadow-md transition border flex items-center justify-center ${
            selectMode
              ? 'bg-amber-100 text-amber-600 border-amber-200 hover:bg-amber-200'
              : 'bg-white text-slate-500 border-slate-100 hover:bg-slate-50'
          }`}
          title={selectMode ? `選択中 (${selectedIds.length}) → モード起動` : '混ざらないまま、隣にいるモード'}
        >
          <Users size={16} />
        </button>

        {selectMode && (
          <button
            onClick={() => { setSelectMode(false); setSelectedIds([]); }}
            className="w-10 h-10 rounded-2xl bg-white text-slate-400 shadow-sm hover:bg-slate-50 transition border border-slate-100 flex items-center justify-center"
            title="選択解除"
          >
            <RotateCcw size={14} />
          </button>
        )}
      </div>

      {/* 選択モードバナー */}
      {selectMode && (
        <div className="absolute bottom-24 left-1/2 -translate-x-1/2 z-10">
          <div className="bg-amber-50 border border-amber-200 rounded-2xl px-4 py-2.5 shadow-sm text-center">
            <p className="text-xs text-amber-700 font-medium">
              {selectedIds.length === 0
                ? 'ノードをクリックして選択してください'
                : `${selectedIds.length}つの声を選択中 — もう一度ボタンを押すと並べて眺められます`}
            </p>
          </div>
        </div>
      )}

      {/* モーダル類 */}
      {showNodeModal && (
        <NodeModal
          node={editingNode}
          onSave={handleSaveNode}
          onClose={() => { setShowNodeModal(false); setEditingNode(null); }}
        />
      )}
      {showDiagnosis && (
        <DiagnosisPanel
          onClose={() => setShowDiagnosis(false)}
          onSaveLog={handleSaveLog}
        />
      )}
      {showMixed && (
        <MixedModePanel
          selectedNodes={selectedNodes}
          onClose={() => { setShowMixed(false); setSelectMode(false); setSelectedIds([]); }}
          onSave={handleSaveMixed}
        />
      )}
    </div>
  );
}

export default function MapCanvas() {
  return (
    <ReactFlowProvider>
      <MapFlow />
    </ReactFlowProvider>
  );
}
