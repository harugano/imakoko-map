'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Map, BookOpen, Home, HelpCircle, ChevronRight } from 'lucide-react';

type Step = {
  id: string;
  number: string;
  label: string;
  title: string;
  icon: string;
  description: string;
  images: { src: string; caption: string }[];
  bullets?: string[];
  note?: string;
};

const steps: Step[] = [
  {
    id: 'home',
    number: '01',
    label: 'ホーム',
    title: 'ホーム画面を開く',
    icon: '🏠',
    description:
      'サイトにアクセスすると、ホーム画面が表示されます。ここからマップやログへ進めます。',
    images: [{ src: '/guide/01_home.png', caption: 'ホーム画面 — アプリのスタート地点です' }],
    bullets: [
      '「マップをひらく」→ マップ画面へ',
      '「ログを見る」→ 過去の振り返りへ',
      '下部に最近のイマここ記録が表示されます',
    ],
  },
  {
    id: 'map',
    number: '02',
    label: 'マップ',
    title: 'マップ画面を見る',
    icon: '🗺️',
    description:
      '中央のキャンバスが、あなたの「いまここ」を映す場所です。最初からサンプルのノード（声の泡）がいくつか置かれています。',
    images: [{ src: '/guide/02_map.png', caption: 'マップ画面 — ノードをドラッグして自由に並べ替えられます' }],
    bullets: [
      'ノードをドラッグ → 自由に移動',
      'マウスホイール / ピンチ → ズーム',
      'キャンバスをドラッグ → 視点を移動',
      'ノードにマウスオーバー → 編集・削除ボタンが出る',
    ],
    note: '左サイドバーの3つのボタンが主な操作の入口です（以降のSTEPで説明します）。',
  },
  {
    id: 'add-node',
    number: '03',
    label: '声を置く',
    title: '声（ノード）を追加する',
    icon: '＋',
    description:
      '左サイドバーの「＋」ボタンをクリックすると、新しい声を追加するモーダルが開きます。自分の中にある感情・気持ち・考えを、ひとことで表してみましょう。',
    images: [
      { src: '/guide/03_node_modal.png', caption: 'ノード追加モーダル — 声の内容を入力します' },
      { src: '/guide/03b_node_modal_filled.png', caption: '入力した状態 — 「保存」でマップに追加されます' },
    ],
    bullets: [
      'タイトル：声をひとことで（例：頑張りたい、休みたい）',
      'タイプ：感情 / 願い / 不安 / 価値観 / 他者の声 / 未来',
      '強さ：1〜5段階（今どれくらい響いているか）',
      'ゾーン：コンフォート / ラーニング / パニック / 未分類',
      'メモ：もっと詳しく書きたいことがあれば（任意）',
    ],
    note: '正しく分類しなくて大丈夫。今の感覚のままで選んでください。',
  },
  {
    id: 'diagnosis',
    number: '04',
    label: '診断',
    title: 'イマここ診断を使う',
    icon: '✨',
    description:
      '左サイドバーの「✨」ボタンをクリックすると、今マップにある声をもとにした診断が表示されます。',
    images: [{ src: '/guide/04_diagnosis.png', caption: 'イマここ診断 — 今の自分の状態をやさしく映し出します' }],
    bullets: [
      'ゾーン傾向バー：コンフォート・ラーニング・パニックのバランス',
      '今響いている感情・感覚のリスト',
      '小さく動き出すためのヒント（最大3つ）',
      '「振り返りを保存」でログに記録できる',
    ],
    note: '診断は「正解」ではなく、今の自分に気づくためのやさしい鏡です。',
  },
  {
    id: 'mixed',
    number: '05',
    label: '隣にいる',
    title: '混ざらないまま、隣にいるモードを使う',
    icon: '👥',
    description:
      '左サイドバーの「👥」ボタンをクリックすると、選んだ声と深く向き合う特別なモードに入ります。',
    images: [
      { src: '/guide/05_select_mode.png', caption: 'STEP 1：向き合いたい声を選ぶ（複数可）' },
      { src: '/guide/05b_nodes_selected.png', caption: 'STEP 2：選んだ声にチェックが入る' },
      { src: '/guide/06_mixed_mode.png', caption: 'STEP 3：もう一度「👥」→ 各声への問いかけが現れる' },
    ],
    bullets: [
      'この声が「安心できる」と感じるのはどんなとき？',
      'この声が「怖い・しんどい」と感じるのはどんなとき？',
      'この声に、もし名前をつけるとしたら？',
      'この声を、今日どう扱ってあげたいですか？',
    ],
    note: '無理に答えなくて構いません。書けるところだけ書いて、最後に「今日のイマここ」を一言残してみてください。',
  },
  {
    id: 'logs',
    number: '06',
    label: 'ログ',
    title: 'ログを見返す',
    icon: '📖',
    description:
      'ナビゲーションの「ログ」から、これまでの振り返り記録を一覧で見られます。',
    images: [{ src: '/guide/08_logs.png', caption: 'ログ画面 — 過去の振り返りが時系列で並びます' }],
    bullets: [
      '診断結果や「今日のイマここ」を振り返る',
      'ゾーンバランスの推移を確認する',
      '関連するノードや次のステップを見返す',
    ],
    note: 'データはブラウザ内（ローカルストレージ）のみに保存されます。外部には送信されません。',
  },
];

const tips = [
  { icon: '🌱', title: '毎日少しずつ', body: '一つの声を追加するだけでも OK。小さく続けることが大切です。' },
  { icon: '🫧', title: '正しく分類しなくていい', body: 'ノードのタイプやゾーンに正解はありません。今の感覚のままで。' },
  { icon: '🤝', title: '混ざらなくていい', body: '「頑張りたい」と「休みたい」が同時にあっていい。矛盾したまま、隣に置いておくことが出発点です。' },
  { icon: '📝', title: 'ログを読み返す', body: '数週間後に読み返すと、自分の変化や繰り返すパターンに気づけます。' },
];

export default function GuidePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-violet-50/30">
      {/* ナビ */}
      <nav className="flex items-center justify-between px-6 py-4 border-b border-slate-100 bg-white/80 backdrop-blur-sm sticky top-0 z-20">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-full bg-violet-100 flex items-center justify-center">
            <span className="text-violet-600 text-xs font-bold">今</span>
          </div>
          <span className="font-semibold text-slate-700 text-sm">イマここ・マップ</span>
        </div>
        <div className="flex items-center gap-1">
          <Link href="/" className="flex items-center gap-1.5 text-xs text-slate-500 hover:text-violet-600 transition px-3 py-1.5 rounded-lg hover:bg-violet-50">
            <Home size={13} />ホーム
          </Link>
          <Link href="/map" className="flex items-center gap-1.5 text-xs text-slate-500 hover:text-violet-600 transition px-3 py-1.5 rounded-lg hover:bg-violet-50">
            <Map size={13} />マップ
          </Link>
          <Link href="/logs" className="flex items-center gap-1.5 text-xs text-slate-500 hover:text-violet-600 transition px-3 py-1.5 rounded-lg hover:bg-violet-50">
            <BookOpen size={13} />ログ
          </Link>
          <Link href="/guide" className="flex items-center gap-1.5 text-xs text-violet-600 font-medium px-3 py-1.5 rounded-lg bg-violet-50">
            <HelpCircle size={13} />使い方
          </Link>
        </div>
      </nav>

      <main className="max-w-3xl mx-auto px-6 py-12">
        {/* ヘッダー */}
        <div className="text-center space-y-4 mb-14">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-gradient-to-br from-violet-100 to-blue-100 shadow-sm mb-1">
            <HelpCircle size={24} className="text-violet-500" />
          </div>
          <h1 className="text-2xl font-bold text-slate-800">使い方ガイド</h1>
          <p className="text-slate-500 text-sm leading-relaxed max-w-md mx-auto">
            イマここ・マップの基本操作を、画面の画像とともに説明します。<br />
            難しく考えず、まず触れてみてください。
          </p>
          {/* ステップ目次 */}
          <div className="flex flex-wrap justify-center gap-2 pt-2">
            {steps.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                className="inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-full border border-violet-100 text-violet-600 hover:bg-violet-50 transition"
              >
                <span>{s.icon}</span>
                <span>{s.label}</span>
              </a>
            ))}
          </div>
        </div>

        {/* ステップ一覧 */}
        <div className="space-y-20">
          {steps.map((step, i) => (
            <section key={step.id} id={step.id} className="scroll-mt-24">
              {/* ステップヘッダー */}
              <div className="flex items-start gap-4 mb-6">
                <div className="shrink-0 w-12 h-12 rounded-2xl bg-violet-500 text-white flex flex-col items-center justify-center shadow-sm">
                  <span className="text-[9px] font-bold leading-none opacity-70">STEP</span>
                  <span className="text-base font-bold leading-tight">{i + 1}</span>
                </div>
                <div>
                  <p className="text-[10px] font-semibold text-violet-400 tracking-widest uppercase mb-0.5">{step.label}</p>
                  <h2 className="text-xl font-bold text-slate-800">{step.title}</h2>
                </div>
              </div>

              {/* 説明文 */}
              <p className="text-sm text-slate-600 leading-relaxed mb-6">{step.description}</p>

              {/* 画像 */}
              <div className={`grid gap-6 mb-6 ${step.images.length > 1 ? 'sm:grid-cols-2' : 'grid-cols-1'}`}>
                {step.images.map((img) => (
                  <div key={img.src} className="rounded-2xl overflow-hidden border border-slate-100 shadow-md bg-white">
                    <div className="relative w-full" style={{ paddingBottom: '62.5%' }}>
                      <Image
                        src={img.src}
                        alt={img.caption}
                        fill
                        className="object-cover object-top"
                        unoptimized
                      />
                    </div>
                    <p className="text-[11px] text-slate-400 text-center py-2 px-3 bg-slate-50 border-t border-slate-100">{img.caption}</p>
                  </div>
                ))}
              </div>

              {/* 箇条書き */}
              {step.bullets && (
                <ul className="space-y-2 mb-5">
                  {step.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2 text-sm text-slate-600">
                      <ChevronRight size={14} className="text-violet-400 mt-0.5 shrink-0" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              )}

              {/* ノート */}
              {step.note && (
                <div className="bg-violet-50 border border-violet-100 rounded-2xl px-4 py-3">
                  <p className="text-xs text-violet-600 leading-relaxed">💡 {step.note}</p>
                </div>
              )}

              {/* 区切り */}
              {i < steps.length - 1 && (
                <div className="mt-16 border-t border-slate-100" />
              )}
            </section>
          ))}
        </div>

        {/* ヒントセクション */}
        <section className="mt-24">
          <h2 className="text-lg font-bold text-slate-800 mb-6 text-center">使い方のヒント</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {tips.map((t) => (
              <div key={t.title} className="bg-white rounded-2xl border border-slate-100 px-5 py-5 shadow-sm">
                <div className="text-2xl mb-3">{t.icon}</div>
                <h3 className="text-sm font-semibold text-slate-700 mb-1.5">{t.title}</h3>
                <p className="text-xs text-slate-500 leading-relaxed">{t.body}</p>
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <div className="mt-16 text-center space-y-4">
          <p className="text-sm text-slate-500">さあ、あなたの声を置いてみましょう。</p>
          <Link
            href="/map"
            className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-2xl bg-violet-500 text-white text-sm font-medium hover:bg-violet-600 transition shadow-sm"
          >
            <Map size={15} />マップをひらく
          </Link>
        </div>

        <footer className="mt-16 text-center pb-8">
          <p className="text-[10px] text-slate-300">混ざらないまま、隣にいる — NPO法人夢ノ森伴走者CUEの思想より</p>
        </footer>
      </main>
    </div>
  );
}
