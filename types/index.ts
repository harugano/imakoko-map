export type NodeType =
  | '感情'
  | '思考'
  | '願い'
  | '不安'
  | '役割'
  | '他者の声'
  | '記憶'
  | '未来'
  | 'タスク'
  | '未分類';

export type ZoneType = '安心' | '挑戦' | 'パニック' | '未設定';

export type RelationType =
  | '近い'
  | '遠い'
  | '矛盾している'
  | '支えている'
  | '怖い'
  | '気になる'
  | 'まだ分からない';

export interface MindNode {
  id: string;
  title: string;
  body: string;
  type: NodeType;
  color: string;
  intensity: 1 | 2 | 3 | 4 | 5;
  zone: ZoneType;
  position: { x: number; y: number };
  createdAt: string;
  updatedAt: string;
}

export interface MindEdge {
  id: string;
  source: string;
  target: string;
  label: RelationType;
}

export interface ReflectionLog {
  id: string;
  date: string;
  imakokoText: string;
  selectedNodeIds: string[];
  comfortScore: number;
  challengeScore: number;
  panicScore: number;
  reflection: string;
  nextTinyStep: string;
}

export interface DiagnosisResult {
  zoneTendency: 'コンフォート寄り' | 'ラーニング寄り' | 'パニック寄り' | 'バランス' | '探索中';
  message: string;
  nearEmotions: string[];
  suggestion: string;
  phase: string;
}

export const NODE_TYPE_COLORS: Record<NodeType, string> = {
  '感情': '#BFDBFE',
  '思考': '#E5E7EB',
  '願い': '#FDE68A',
  '不安': '#D1D5DB',
  '役割': '#DDD6FE',
  '他者の声': '#C4B5FD',
  '記憶': '#FBCFE8',
  '未来': '#BBF7D0',
  'タスク': '#FED7AA',
  '未分類': '#F3F4F6',
};

export const NODE_TYPE_LABELS: NodeType[] = [
  '感情', '思考', '願い', '不安', '役割', '他者の声', '記憶', '未来', 'タスク', '未分類',
];

export const ZONE_LABELS: ZoneType[] = ['安心', '挑戦', 'パニック', '未設定'];

export const RELATION_LABELS: RelationType[] = [
  '近い', '遠い', '矛盾している', '支えている', '怖い', '気になる', 'まだ分からない',
];

export const ZONE_COLORS: Record<ZoneType, string> = {
  '安心': '#BFDBFE',
  '挑戦': '#BBF7D0',
  'パニック': '#FECACA',
  '未設定': '#E5E7EB',
};
