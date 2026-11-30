import type { Topic } from '../data/types';

/** 題名を2文字ずつに分けた集合（日本語は単語の区切りがないので、2文字の重なりで近さを測る） */
const bigrams = (s: string): Set<string> => {
  const t = s.replace(/[（）「」？・、。\s]/g, '');
  const out = new Set<string>();
  for (let i = 0; i < t.length - 1; i++) out.add(t.slice(i, i + 2));
  return out;
};

const overlap = <T>(a: Set<T>, b: Set<T>) => [...a].filter((x) => b.has(x)).length;

/**
 * 関連するトピックを近い順に選ぶ。
 * 本文中のリンク・検索用の言い換え・題名の重なり・分類・年齢で点をつけ、同点なら重要度順。
 */
export function relatedTopics(topic: Topic, all: Topic[], n = 4): Topic[] {
  const text = JSON.stringify(topic.sections);
  const kw = new Set(topic.keywords);
  const tb = bigrams(topic.title + topic.keywords.join(''));
  return all
    .filter((t) => t.slug !== topic.slug)
    .map((t) => {
      let score = 0;
      if (text.includes(`/topics/${t.slug}/`)) score += 6;
      if (JSON.stringify(t.sections).includes(`/topics/${topic.slug}/`)) score += 4;
      score += overlap(kw, new Set(t.keywords)) * 2;
      score += Math.min(overlap(tb, bigrams(t.title + t.keywords.join(''))), 3);
      if (t.category === topic.category) score += 4;
      if (t.ages.some((a) => topic.ages.includes(a))) score += 1;
      return { t, score };
    })
    .sort((a, b) => b.score - a.score || a.t.order - b.t.order)
    .slice(0, n)
    .map((x) => x.t);
}
