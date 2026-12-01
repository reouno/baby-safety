/**
 * 公開前のファクトチェックの記録と、記録と中身がずれていないかの検査。
 *
 * 各トピックの中身（order と keywords を除く全項目）からハッシュを作り、
 * factchecks.ts に記録したハッシュと一致しなければビルドを止める。
 * 中身を変えたら、別の目でファクトチェックをかけ（CLAUDE.md「公開前のファクトチェック」）、
 * 指摘を直してから記録を更新する。記録の更新だけで済ませてはいけない。
 */
import type { Topic } from './types';
import { factchecks, type FactCheck } from './factchecks';

/** 並び順と検索語は事実に関わらないので、変えても再チェックは要らない */
const EXCLUDED: ReadonlySet<string> = new Set(['order', 'keywords']);

/** キーの順番によらない文字列化 */
const canonical = (v: unknown): string => {
  if (Array.isArray(v)) return `[${v.map(canonical).join(',')}]`;
  if (v && typeof v === 'object') {
    const keys = Object.keys(v as Record<string, unknown>)
      .filter((k) => (v as Record<string, unknown>)[k] !== undefined)
      .sort();
    return `{${keys.map((k) => `${JSON.stringify(k)}:${canonical((v as Record<string, unknown>)[k])}`).join(',')}}`;
  }
  return JSON.stringify(v);
};

/** cyrb53（53ビットの軽いハッシュ）を16進で */
const cyrb53 = (str: string): string => {
  let h1 = 0xdeadbeef;
  let h2 = 0x41c6ce57;
  for (let i = 0; i < str.length; i++) {
    const ch = str.charCodeAt(i);
    h1 = Math.imul(h1 ^ ch, 2654435761);
    h2 = Math.imul(h2 ^ ch, 1597334677);
  }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
  return (4294967296 * (2097151 & h2) + (h1 >>> 0)).toString(16).padStart(14, '0');
};

export const contentHash = (t: Topic): string => {
  const body = Object.fromEntries(Object.entries(t).filter(([k]) => !EXCLUDED.has(k)));
  return cyrb53(canonical(body));
};

const DATE = /^\d{4}-\d{2}-\d{2}$/;

export const checkFactchecks = (topics: Topic[], records: Record<string, FactCheck> = factchecks): string[] => {
  const errors: string[] = [];
  const slugs = new Set(topics.map((t) => t.slug));

  for (const t of topics) {
    const hash = contentHash(t);
    const r = records[t.slug];
    const fix = `ファクトチェックをかけて指摘を直したあと、src/data/factchecks.ts の '${t.slug}' を { date: 'YYYY-MM-DD', hash: '${hash}', status: 'reviewed', note: '何を照合したか' } にする`;
    if (!r) {
      errors.push(`[${t.slug}] ファクトチェックの記録がない。${fix}`);
      continue;
    }
    if (!DATE.test(r.date)) errors.push(`[${t.slug}] factchecks の date は YYYY-MM-DD: ${r.date}`);
    if (r.status === 'reviewed' && r.date < t.checked) {
      errors.push(`[${t.slug}] ファクトチェックの日付（${r.date}）が checked（${t.checked}）より古い。${fix}`);
    }
    if (r.status === 'reviewed' && !r.note.trim()) errors.push(`[${t.slug}] factchecks の note が空`);
    if (r.hash !== hash) {
      errors.push(`[${t.slug}] 前回のファクトチェックのあとで中身が変わっている。${fix}`);
    }
  }
  for (const slug of Object.keys(records)) {
    if (!slugs.has(slug)) errors.push(`factchecks に存在しないトピック '${slug}' の記録がある`);
  }
  return errors;
};
