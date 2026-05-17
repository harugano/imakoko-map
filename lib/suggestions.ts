import { MindNode } from '@/types';

interface Suggestion {
  text: string;
  icon: string;
}

export function getSuggestions(nodes: MindNode[]): Suggestion[] {
  const suggestions: Suggestion[] = [];

  const hasAnxiety = nodes.some(n => n.type === '不安');
  const hasHighIntensityAnxiety = nodes.some(n => n.type === '不安' && n.intensity >= 4);
  const hasOthersVoice = nodes.some(n => n.type === '他者の声');
  const hasWish = nodes.some(n => n.type === '願い');
  const hasFuture = nodes.some(n => n.type === '未来');
  const hasPanic = nodes.some(n => n.zone === 'パニック');
  const hasChallenge = nodes.some(n => n.zone === '挑戦');

  if (hasPanic && hasHighIntensityAnxiety) {
    suggestions.push({
      text: '今日は決めずに寝てみましょう。答えは明日の自分に預けてもいいかもしれません。',
      icon: '🌙',
    });
  }

  if (hasAnxiety) {
    suggestions.push({
      text: '不安ノードを1つだけ、少し遠くに置いてみましょう。消さなくていい、ただ距離を取るだけで大丈夫です。',
      icon: '🌊',
    });
  }

  if (hasOthersVoice) {
    suggestions.push({
      text: '「他者の声」と「自分の声」を分けて並べてみましょう。どちらが今の自分の言葉ですか？',
      icon: '👥',
    });
  }

  if (hasWish || hasFuture) {
    suggestions.push({
      text: '願いノードに、もう少し具体的な名前をつけてみましょう。「〇〇したい」から「〇〇になったらどんな気持ちか」を書いてみても。',
      icon: '✨',
    });
  }

  if (hasChallenge) {
    suggestions.push({
      text: '5分だけ、挑戦ノードについてノートに書き出してみましょう。完璧でなくていいです。',
      icon: '📝',
    });
  }

  if (nodes.length > 0 && !hasWish && !hasFuture) {
    suggestions.push({
      text: '今の気持ちの中に、小さな願いはありますか？まだ言葉にならなくてもいいので、感じてみましょう。',
      icon: '🌱',
    });
  }

  suggestions.push({
    text: '誰か一人に、今日感じたことを一言だけ話してみましょう。答えを求めなくていいです。',
    icon: '💬',
  });

  if (nodes.length >= 3) {
    suggestions.push({
      text: '今一番光っているノードと、一番遠く感じるノードを見比べてみましょう。その距離に、何かヒントがあるかもしれません。',
      icon: '🔭',
    });
  }

  return suggestions.slice(0, 3);
}
