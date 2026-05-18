const {
  Document, Packer, Paragraph, TextRun, ImageRun, HeadingLevel,
  AlignmentType, BorderStyle, Table, TableRow, TableCell,
  WidthType, ShadingType, convertInchesToTwip, SectionType,
  HorizontalPositionAlign, VerticalPositionAlign,
  PageBreak
} = require('docx');
const fs = require('fs');
const path = require('path');

const SCREENSHOTS = 'C:/Users/User/screenshots';
const OUT_FILE = 'C:/Users/User/Downloads/イマここマップ_使い方ガイド.docx';

function img(name, widthEmu, heightEmu) {
  const p = path.join(SCREENSHOTS, name);
  if (!fs.existsSync(p)) {
    console.warn(`WARNING: ${name} not found, skipping image`);
    return null;
  }
  const data = fs.readFileSync(p);
  // Get image dimensions via simple PNG header parsing
  // PNG: bytes 16-19 = width, 20-23 = height (big-endian)
  let w = 1280, h = 800;
  if (data[1] === 0x50 && data[2] === 0x4E) { // PNG signature
    w = data.readUInt32BE(16);
    h = data.readUInt32BE(20);
  }
  const aspect = h / w;
  const finalW = widthEmu || 5500000;
  const finalH = heightEmu || Math.round(finalW * aspect);

  return new ImageRun({
    type: 'png',
    data,
    transformation: {
      width: Math.round(finalW / 9525),   // EMU → pixels (1px = 9525 EMU)
      height: Math.round(finalH / 9525),
    },
  });
}

function heading1(text) {
  return new Paragraph({
    text,
    heading: HeadingLevel.HEADING_1,
    spacing: { before: 400, after: 200 },
  });
}

function heading2(text) {
  return new Paragraph({
    text,
    heading: HeadingLevel.HEADING_2,
    spacing: { before: 300, after: 150 },
  });
}

function body(text, options = {}) {
  return new Paragraph({
    children: [new TextRun({ text, size: 22, ...options })],
    spacing: { before: 100, after: 100 },
  });
}

function bullet(text) {
  return new Paragraph({
    bullet: { level: 0 },
    children: [new TextRun({ text, size: 22 })],
    spacing: { before: 80, after: 80 },
  });
}

function bold(text) {
  return new Paragraph({
    children: [new TextRun({ text, bold: true, size: 22 })],
    spacing: { before: 120, after: 80 },
  });
}

function imageBlock(name, widthPx = 580) {
  const widthEmu = widthPx * 9525;
  const image = img(name, widthEmu);
  if (!image) return [body(`[画像: ${name}]`)];
  return [
    new Paragraph({
      children: [image],
      alignment: AlignmentType.CENTER,
      spacing: { before: 150, after: 150 },
    }),
  ];
}

function caption(text) {
  return new Paragraph({
    children: [new TextRun({ text, size: 18, color: '888888', italics: true })],
    alignment: AlignmentType.CENTER,
    spacing: { before: 0, after: 200 },
  });
}

function divider() {
  return new Paragraph({
    border: { bottom: { style: BorderStyle.SINGLE, size: 6, color: 'E2E8F0' } },
    spacing: { before: 300, after: 300 },
    text: '',
  });
}

function pageBreak() {
  return new Paragraph({ children: [new PageBreak()] });
}

// ──────────────────────────────────────────────────────────
//  Document sections
// ──────────────────────────────────────────────────────────

const children = [];

// ===== COVER =====
children.push(
  new Paragraph({ text: '', spacing: { before: 1200 } }),
  new Paragraph({
    children: [new TextRun({ text: 'イマここ・マップ', bold: true, size: 56, color: '4C1D95' })],
    alignment: AlignmentType.CENTER,
  }),
  new Paragraph({
    children: [new TextRun({ text: '使い方ガイド', size: 36, color: '6D28D9' })],
    alignment: AlignmentType.CENTER,
    spacing: { after: 200 },
  }),
  new Paragraph({
    children: [new TextRun({ text: '「混ざらないまま、隣にいる」', italics: true, size: 26, color: '7C3AED' })],
    alignment: AlignmentType.CENTER,
    spacing: { after: 600 },
  }),
  new Paragraph({
    children: [new TextRun({ text: 'NPO法人夢ノ森伴走者CUE', size: 22, color: '64748B' })],
    alignment: AlignmentType.CENTER,
  }),
  pageBreak(),
);

// ===== INTRO =====
children.push(
  heading1('はじめに'),
  body('イマここ・マップは、自分の中にある声・感情・考えを「ノード（泡）」として並べ、それぞれの関係を眺めながら、「今、私はここにいる」という自分の居場所を見つけるためのツールです。'),
  body(''),
  body('大切なのは、すべての声を「正しく整理する」ことではありません。バラバラのまま、混ざらないまま、隣に置いておくこと――そこから気づきが生まれます。'),
  body(''),
  body('このガイドでは、アプリの基本的な使い方を画面の画像とともに説明します。'),
  divider(),
);

// ===== STEP 1: HOME =====
children.push(
  heading1('STEP 1 ｜ ホーム画面を開く'),
  body('ブラウザで「イマここ・マップ」を開くと、ホーム画面が表示されます。'),
  ...imageBlock('01_home.png', 560),
  caption('▲ ホーム画面 — サイトにアクセスすると最初に表示されます'),
  body(''),
  bold('ホーム画面でできること'),
  bullet('「マップを開く」ボタンからマップ画面へ進む'),
  bullet('最近の振り返りログを確認する'),
  bullet('このアプリの考え方（ゾーン・ノードについて）を確認する'),
  body(''),
  body('準備ができたら、「マップを開く」ボタンをクリックしてください。'),
  divider(),
);

// ===== STEP 2: MAP =====
children.push(
  heading1('STEP 2 ｜ マップ画面を見る'),
  body('マップ画面には、最初からサンプルのノードがいくつか配置されています。画面の中央に広がるキャンバスが、あなたの「いまここ」を映す場所です。'),
  ...imageBlock('02_map.png', 560),
  caption('▲ マップ画面 — ノードをドラッグして自由に並べ替えられます'),
  body(''),
  bold('マップ画面の基本操作'),
  bullet('ノードをドラッグ → 自由に移動できます'),
  bullet('マウスホイール / ピンチ → ズームイン・アウト'),
  bullet('キャンバスをドラッグ → 視点を移動'),
  bullet('ノードにマウスオーバー → 編集・削除ボタンが表示されます'),
  body(''),
  body('左側のサイドバーには、3つのボタンがあります（下のSTEPで説明します）。'),
  divider(),
);

// ===== STEP 3: ADD NODE =====
children.push(
  heading1('STEP 3 ｜ 声（ノード）を追加する'),
  body('左サイドバーの「＋」ボタンをクリックすると、新しいノードを追加するモーダルが開きます。'),
  ...imageBlock('03_node_modal.png', 480),
  caption('▲ ノード追加モーダル — 自分の中にある「声」を入力します'),
  body(''),
  bold('入力できる項目'),
  bullet('タイトル：声をひとことで表す言葉（例：頑張りたい、休みたい）'),
  bullet('タイプ：感情・願い・不安・価値観・他者の声・未来の5種類'),
  bullet('色：その声のイメージカラー'),
  bullet('強さ：1〜5段階（どれくらい強くその声が響いているか）'),
  bullet('ゾーン：コンフォートゾーン・ラーニングゾーン・パニックゾーン・未分類'),
  bullet('メモ：その声についてもっと詳しく書きたいこと（任意）'),
  body(''),
  ...imageBlock('03b_node_modal_filled.png', 480),
  caption('▲ 入力した状態 — 「保存」ボタンでマップに追加されます'),
  body(''),
  body('入力が終わったら「保存」ボタンをクリック。ノードがマップに追加されます。'),
  divider(),
);

// ===== STEP 4: DIAGNOSIS =====
children.push(
  heading1('STEP 4 ｜ イマここ診断を使う'),
  body('左サイドバーの「✨」（星マーク）ボタンをクリックすると、現在のノードをもとにした「イマここ診断」が表示されます。'),
  ...imageBlock('04_diagnosis.png', 480),
  caption('▲ イマここ診断パネル — 今の自分の状態をやさしく映し出します'),
  body(''),
  bold('診断でわかること'),
  bullet('ゾーン傾向：コンフォート・ラーニング・パニックのバランス'),
  bullet('今あなたの中で響いている感情・感覚のリスト'),
  bullet('小さく動き出すためのヒント（3つのサジェスト）'),
  body(''),
  body('診断結果は「押しつけ」ではありません。今の自分に気づくための、やさしい鏡として使ってください。'),
  body(''),
  body('「振り返りを保存」ボタンで、診断結果をログに残すこともできます。'),
  divider(),
);

// ===== STEP 5: SELECT MODE =====
children.push(
  heading1('STEP 5 ｜ 混ざらないまま、隣にいるモードを使う'),
  body('左サイドバーの「👥」ボタンをクリックすると、ノードを選んで深く向き合う「混ざらないまま、隣にいるモード」に入ります。'),
  ...imageBlock('05_select_mode.png', 480),
  caption('▲ 選択モード — 向き合いたいノードを選びます（複数可）'),
  body(''),
  body('各ノードにチェックボックスが現れます。向き合いたい声を2〜3個選んでクリックしてください。'),
  ...imageBlock('05b_nodes_selected.png', 480),
  caption('▲ 選択した状態 — 選んだノードにチェックが入ります'),
  body(''),
  bold('選択できたら、もう一度「👥」ボタンをクリック'),
  ...imageBlock('06_mixed_mode.png', 480),
  caption('▲ 混ざらないまま、隣にいるモード — 選んだ声それぞれに問いかけが現れます'),
  body(''),
  body('選んだノードそれぞれに対して、4つの問いかけが表示されます：'),
  bullet('この声が「安心できる」と感じるのはどんなとき？'),
  bullet('この声が「怖い・しんどい」と感じるのはどんなとき？'),
  bullet('この声に、もし名前をつけるとしたら？'),
  bullet('この声を、今日どう扱ってあげたいですか？'),
  body(''),
  body('無理に答えなくて構いません。書けるところだけ書いて、「今日のイマここ」に一言残してみてください。'),
  divider(),
);

// ===== STEP 6: LOGS =====
children.push(
  heading1('STEP 6 ｜ ログを見返す'),
  body('上部ナビゲーションの「ログ」リンクをクリックすると、これまでの振り返り記録が一覧で表示されます。'),
  ...imageBlock('08_logs.png', 560),
  caption('▲ ログ画面 — 過去の振り返りが時系列で並んでいます'),
  body(''),
  bold('ログ画面でできること'),
  bullet('過去の診断結果や「今日のイマここ」を見返す'),
  bullet('ゾーンバランスの推移を確認する'),
  bullet('関連するノードと次のステップを振り返る'),
  body(''),
  body('ログはすべてブラウザのローカルストレージに保存されています。データはお使いのブラウザ内にのみ存在し、外部には送信されません。'),
  divider(),
);

// ===== TIPS =====
children.push(
  heading1('使い方のヒント'),
  body(''),
  bold('🌱 毎日少しずつ使う'),
  body('毎日同じ時間に開いて、今日の声を一つだけ追加するだけでも OK です。小さく続けることが大切です。'),
  body(''),
  bold('🗺️ 「正しい答え」を探さない'),
  body('ノードの種類やゾーンに「正解」はありません。今の自分が感じるままに選んでください。'),
  body(''),
  bold('🤝 混ざらなくていい'),
  body('複数の声が矛盾していても構いません。「頑張りたい」と「休みたい」が同時に存在していい。それぞれの声を、隣に置いておくことが出発点です。'),
  body(''),
  bold('📝 ログを読み返す'),
  body('数週間後にログを見返すと、自分の変化や繰り返すパターンに気づくことがあります。'),
  divider(),
);

// ===== FOOTER =====
children.push(
  new Paragraph({
    children: [new TextRun({ text: 'NPO法人夢ノ森伴走者CUE　｜　イマここ・マップ　使い方ガイド', size: 18, color: '94A3B8' })],
    alignment: AlignmentType.CENTER,
    spacing: { before: 400 },
  }),
  new Paragraph({
    children: [new TextRun({ text: 'https://imakoko-map.netlify.app', size: 18, color: '6D28D9' })],
    alignment: AlignmentType.CENTER,
  }),
);

// ──────────────────────────────────────────────────────────
//  Build document
// ──────────────────────────────────────────────────────────

const doc = new Document({
  styles: {
    default: {
      document: {
        run: { font: 'Noto Sans JP', size: 22, color: '1E293B' },
        paragraph: { spacing: { line: 360 } },
      },
      heading1: {
        run: { font: 'Noto Sans JP', size: 32, bold: true, color: '4C1D95' },
        paragraph: { spacing: { before: 500, after: 200 }, border: { bottom: { style: BorderStyle.SINGLE, size: 8, color: 'DDD6FE' } } },
      },
      heading2: {
        run: { font: 'Noto Sans JP', size: 26, bold: true, color: '6D28D9' },
        paragraph: { spacing: { before: 350, after: 150 } },
      },
    },
  },
  sections: [
    {
      properties: {
        page: {
          margin: { top: 1080, right: 1080, bottom: 1080, left: 1080 },
        },
      },
      children,
    },
  ],
});

Packer.toBuffer(doc).then((buffer) => {
  fs.writeFileSync(OUT_FILE, buffer);
  console.log(`✅ Saved: ${OUT_FILE} (${(buffer.length / 1024).toFixed(1)} KB)`);
}).catch(console.error);
