# イマここ・マップ

> 混ざらないまま、隣にいる。

自分の頭の中をマップ化し、「今、私はここにいる」を静かに見つけるアプリです。

---

## 設計思想

NPO法人夢ノ森伴走者CUEの思想「混ざらないまま、隣にいる」をもとに作られています。

**大切にすること**
- 感情・思考・願い・不安を、無理にひとつにまとめない
- 各ノードを隣に置き、近さ・遠さ・関係性を見えるようにする
- 「今、私はここにいる」と気づける余白を残す
- 正解を押しつけず、伴走するアプリであること

**やらないこと**
- ユーザーを断定・分類しない
- 効率や最適化を急がない
- 「〇〇すべきです」と命令しない

---

## 起動方法

```bash
npm install
npm run dev
```

ブラウザで http://localhost:3000 を開く。

---

## 主な機能

| 機能 | 説明 |
|------|------|
| 思考ノード | 頭の中の声をノードとして置く |
| マップ表示 | React Flowでドラッグ・接続 |
| 関係性ラベル | 近い・遠い・矛盾している・支えている など |
| イマここ診断 | ゾーン傾向をやさしく可視化 |
| 混ざらないまま隣にいるモード | 複数ノードを並べて内省 |
| 内省ログ | 日ごとのイマここを保存・振り返り |

---

## 技術構成

| 技術 | 用途 |
|------|------|
| Next.js 15 (App Router) | フレームワーク |
| TypeScript | 型安全 |
| Tailwind CSS | スタイリング |
| React Flow | マップ描画 |
| Zustand + localStorage | 状態管理・データ保存 |
| lucide-react | アイコン |

---

## ディレクトリ構成

```
imakoko-map/
├── app/
│   ├── page.tsx            # ホーム
│   ├── map/page.tsx        # マップ画面
│   └── logs/page.tsx       # ログ画面
├── components/
│   ├── map/
│   │   ├── MapCanvas.tsx           # メインキャンバス
│   │   ├── MindNodeComponent.tsx   # カスタムノード
│   │   ├── CustomEdge.tsx          # カスタムエッジ
│   │   ├── DiagnosisPanel.tsx      # 診断パネル
│   │   └── MixedModePanel.tsx      # 混ざらないまま隣にいるモード
│   └── modals/
│       └── NodeModal.tsx           # ノード追加・編集
├── store/mindMapStore.ts   # Zustandストア
├── types/index.ts          # 型定義
├── lib/
│   ├── diagnosis.ts        # 診断ロジック
│   └── suggestions.ts      # 提案ロジック
└── data/initialNodes.ts    # サンプルデータ
```

---

このアプリは、ユーザーを分析しすぎません。
それぞれの声が、混ざらないまま、隣にいられる場所をつくりたい。
