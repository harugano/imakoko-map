'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { MindNode, MindEdge, ReflectionLog, NodeType, ZoneType, RelationType } from '@/types';
import { initialNodes, initialEdges } from '@/data/initialNodes';

interface MindMapState {
  nodes: MindNode[];
  edges: MindEdge[];
  logs: ReflectionLog[];

  // Node actions
  addNode: (node: Omit<MindNode, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateNode: (id: string, updates: Partial<Omit<MindNode, 'id' | 'createdAt'>>) => void;
  deleteNode: (id: string) => void;
  moveNode: (id: string, position: { x: number; y: number }) => void;

  // Edge actions
  addEdge: (edge: Omit<MindEdge, 'id'>) => void;
  updateEdge: (id: string, label: RelationType) => void;
  deleteEdge: (id: string) => void;

  // Log actions
  addLog: (log: Omit<ReflectionLog, 'id'>) => void;
  deleteLog: (id: string) => void;

  // Reset
  resetToInitial: () => void;
}

export const useMindMapStore = create<MindMapState>()(
  persist(
    (set) => ({
      nodes: initialNodes,
      edges: initialEdges,
      logs: [],

      addNode: (nodeData) =>
        set((state) => ({
          nodes: [
            ...state.nodes,
            {
              ...nodeData,
              id: `node-${Date.now()}`,
              createdAt: new Date().toISOString(),
              updatedAt: new Date().toISOString(),
            },
          ],
        })),

      updateNode: (id, updates) =>
        set((state) => ({
          nodes: state.nodes.map((n) =>
            n.id === id ? { ...n, ...updates, updatedAt: new Date().toISOString() } : n
          ),
        })),

      deleteNode: (id) =>
        set((state) => ({
          nodes: state.nodes.filter((n) => n.id !== id),
          edges: state.edges.filter((e) => e.source !== id && e.target !== id),
        })),

      moveNode: (id, position) =>
        set((state) => ({
          nodes: state.nodes.map((n) =>
            n.id === id ? { ...n, position, updatedAt: new Date().toISOString() } : n
          ),
        })),

      addEdge: (edgeData) =>
        set((state) => {
          const exists = state.edges.some(
            (e) =>
              (e.source === edgeData.source && e.target === edgeData.target) ||
              (e.source === edgeData.target && e.target === edgeData.source)
          );
          if (exists) return state;
          return {
            edges: [
              ...state.edges,
              { ...edgeData, id: `edge-${Date.now()}` },
            ],
          };
        }),

      updateEdge: (id, label) =>
        set((state) => ({
          edges: state.edges.map((e) => (e.id === id ? { ...e, label } : e)),
        })),

      deleteEdge: (id) =>
        set((state) => ({
          edges: state.edges.filter((e) => e.id !== id),
        })),

      addLog: (logData) =>
        set((state) => ({
          logs: [
            { ...logData, id: `log-${Date.now()}` },
            ...state.logs,
          ],
        })),

      deleteLog: (id) =>
        set((state) => ({
          logs: state.logs.filter((l) => l.id !== id),
        })),

      resetToInitial: () =>
        set({ nodes: initialNodes, edges: initialEdges, logs: [] }),
    }),
    {
      name: 'imakoko-map-storage',
    }
  )
);
