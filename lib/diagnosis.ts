import { MindNode, DiagnosisResult } from '@/types';

export function diagnose(nodes: MindNode[]): DiagnosisResult {
  if (nodes.length === 0) {
    return {
      zoneTendency: '探索中',
      message: 'まだノードがありません。頭の中にある声を、ひとつずつ置いていきましょう。急がなくて大丈夫です。',
      nearEmotions: [],
      suggestion: 'まず一つ、今頭に浮かんでいる言葉をノードに書いてみましょう。',
      phase: '始まりの場所',
    };
  }

  const zoneCounts = { '安心': 0, '挑戦': 0, 'パニック': 0, '未設定': 0 };
  const typeCounts: Record<string, number> = {};
  let totalIntensity = 0;
  let panicIntensity = 0;

  for (const node of nodes) {
    zoneCounts[node.zone]++;
    typeCounts[node.type] = (typeCounts[node.type] || 0) + 1;
    totalIntensity += node.intensity;
    if (node.zone === 'パニック') panicIntensity += node.intensity;
  }

  const total = nodes.length;
  const comfortRatio = zoneCounts['安心'] / total;
  const challengeRatio = zoneCounts['挑戦'] / total;
  const panicRatio = zoneCounts['パニック'] / total;

  const nearEmotions = nodes
    .filter(n => n.intensity >= 4)
    .sort((a, b) => b.intensity - a.intensity)
    .slice(0, 3)
    .map(n => n.title);

  // ゾーン傾向の判定
  let zoneTendency: DiagnosisResult['zoneTendency'];
  let message: string;
  let phase: string;
  let suggestion: string;

  const hasAnxiety = (typeCounts['不安'] || 0) > 0;
  const hasOthersVoice = (typeCounts['他者の声'] || 0) > 0;
  const hasWish = (typeCounts['願い'] || 0) > 0;
  const hasFuture = (typeCounts['未来'] || 0) > 0;

  if (panicRatio > 0.5 && panicIntensity / Math.max(zoneCounts['パニック'], 1) >= 4) {
    zoneTendency = 'パニック寄り';
    phase = '少し立ち止まれる場所';
    message = '今のあなたには、強い波が押し寄せているかもしれません。それでも、ここに来て言葉を置けたこと、それ自体がすでに一歩かもしれません。急いで解決しなくて大丈夫です。まずは、今ここにいることを認めてあげましょう。';
    suggestion = '今日は決めずに、ただ「怖い」と書いてみるだけでいいかもしれません。';
  } else if (comfortRatio > 0.6) {
    zoneTendency = 'コンフォート寄り';
    phase = '安心の中にいる場所';
    message = '今のあなたは、比較的安心できる場所にいるかもしれません。それは大切なことです。ここから、少しだけ気になっていることを覗いてみる余裕が生まれているかもしれません。';
    suggestion = '「気になる」と感じているノードを一つ選んで、少しだけ近づいてみましょう。';
  } else if (challengeRatio > 0.4 && (hasWish || hasFuture)) {
    zoneTendency = 'ラーニング寄り';
    phase = '次の一歩が見え始めている場所';
    message = '今のあなたは、挑戦したい気持ちと、願いや未来への声を持っているかもしれません。少し怖さもあるかもしれないけれど、その怖さは「大切にしているものがある」サインかもしれません。';
    suggestion = '願いノードの中で、今一番光っているものに名前をつけてみましょう。';
  } else if (hasAnxiety && hasOthersVoice && (typeCounts['感情'] || 0) + (typeCounts['思考'] || 0) < 2) {
    zoneTendency = '探索中';
    phase = '自分の声を探している場所';
    message = '今のあなたの中には、不安の声と、誰かの期待の声が並んでいるかもしれません。どちらが「自分の本音」か、まだはっきりしなくていい。まずは、それぞれの声を隣に置いてみましょう。';
    suggestion = '「不安」と「他者の声」のノードを並べて眺めてみましょう。どちらが今、少し遠くに置きたいですか？';
  } else {
    zoneTendency = 'バランス';
    phase = '今の自分と向き合っている場所';
    message = '今のあなたは、いくつかの声が混ざり合いながら、それでも少しずつ整理しようとしているかもしれません。正解に急がなくて大丈夫です。それぞれの声が、何かを大切にしているはずです。';
    suggestion = '今一番「気になっている」ノードを一つ選んで、その声に「どんな優しさがあるか」を考えてみましょう。';
  }

  return { zoneTendency, message, nearEmotions, suggestion, phase };
}

export function getZoneScores(nodes: MindNode[]) {
  const total = nodes.length || 1;
  const comfort = nodes.filter(n => n.zone === '安心').length;
  const challenge = nodes.filter(n => n.zone === '挑戦').length;
  const panic = nodes.filter(n => n.zone === 'パニック').length;

  return {
    comfortScore: Math.round((comfort / total) * 5),
    challengeScore: Math.round((challenge / total) * 5),
    panicScore: Math.round((panic / total) * 5),
  };
}
