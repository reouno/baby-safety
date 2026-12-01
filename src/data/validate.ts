/**
 * トピックのデータをビルド時に検査する。1つでも問題があればビルドを止める。
 * 型（types.ts）で表せない決まり（出典の参照、日付、未使用の出典など）をここで見る。
 */
import type { Topic } from './types';
import { checkFactchecks } from './factcheck';

const CITE = /\[([a-z0-9_,\- ]+)\]/gi;
const SLUG = /^[a-z0-9]+(-[a-z0-9]+)*$/;
const ID = /^[a-z0-9_-]+$/i;

/** 本文中の [id] をすべて拾う */
const citedIn = (text: string): string[] =>
  [...text.matchAll(CITE)].flatMap((m) => m[1]!.split(',').map((s) => s.trim()));

const isValidDate = (s: string): boolean => {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(s)) return false;
  const d = new Date(`${s}T00:00:00Z`);
  return !Number.isNaN(d.getTime()) && d.toISOString().slice(0, 10) === s;
};

export const validateTopics = (topics: Topic[]): void => {
  const errors: string[] = [];
  const slugs = new Set<string>();
  const orders = new Set<number>();

  for (const t of topics) {
    const err = (msg: string) => errors.push(`[${t.slug}] ${msg}`);

    if (!SLUG.test(t.slug)) err(`slug は小文字英数字とハイフンのみ: ${t.slug}`);
    if (slugs.has(t.slug)) err('slug が重複');
    slugs.add(t.slug);
    if (!Number.isInteger(t.order) || t.order < 1) err(`order は1以上の整数にする: ${t.order}`);
    if (orders.has(t.order)) err(`order が重複: ${t.order}`);
    orders.add(t.order);

    if (!isValidDate(t.checked)) err(`checked は YYYY-MM-DD の実在する日付: ${t.checked}`);
    for (const [name, v] of [
      ['title', t.title],
      ['summary', t.summary],
      ['verdict', t.verdict],
      ['description', t.description],
    ] as const) {
      if (!v.trim()) err(`${name} が空`);
    }
    if (t.stats.length === 0) err('stats（数字で見る）が1つもない');
    if (t.keywords.length === 0 || t.keywords.some((k) => !k.trim())) err('keywords（検索用の言い換え）が空');
    if (t.ages.length === 0 || new Set(t.ages).size !== t.ages.length) err('ages（対象年齢）が空か重複している');

    // 出典の一覧
    const ids = new Set<string>();
    for (const s of t.sources) {
      if (!ID.test(s.id)) err(`出典 id は英数字・_・- のみ: ${s.id}`);
      if (ids.has(s.id)) err(`出典 id が重複: ${s.id}`);
      ids.add(s.id);
      if (!s.url.startsWith('https://')) err(`出典 ${s.id} の URL は https:// で始める`);
      if (!s.title.trim() || !s.publisher.trim()) err(`出典 ${s.id} に資料名か発行元がない`);
    }

    // どこで何が引用されているか
    const used = new Set<string>();
    const useText = (where: string, text: string) => {
      for (const id of citedIn(text)) {
        if (!ids.has(id)) err(`${where}: 出典一覧にない id [${id}]`);
        used.add(id);
      }
    };
    const useIds = (where: string, list: string[], required: boolean) => {
      if (required && list.length === 0) err(`${where}: 出典がない`);
      for (const id of list) {
        if (!ids.has(id)) err(`${where}: 出典一覧にない id ${id}`);
        used.add(id);
      }
    };

    useText('verdict', t.verdict);
    t.actions.forEach((a, i) => useText(`actions[${i}]`, a));
    t.stats.forEach((s) => useIds(`stats「${s.label}」`, s.sources, true));
    if (t.keyChart) useIds(`keyChart「${t.keyChart.title}」`, t.keyChart.sources, true);

    const faqCount = t.sections.reduce((n, sec) => n + (sec.faqs?.length ?? 0), 0);
    if (faqCount === 0) err('よくある質問（条件の違いに答える Q&A）がない');

    const sectionIds = new Set<string>();
    for (const sec of t.sections) {
      const at = `sections.${sec.id}`;
      if (!ID.test(sec.id)) err(`${at}: section id は英数字・_・- のみ`);
      if (sectionIds.has(sec.id) || sec.id === 'sources') err(`${at}: section id が重複か予約語`);
      sectionIds.add(sec.id);
      sec.paragraphs?.forEach((p) => useText(at, p));
      sec.bullets?.forEach((b) => useText(at, b));
      sec.charts?.forEach((c) => {
        useIds(`${at} グラフ「${c.title}」`, c.sources, true);
        if (c.bars.some((b) => !Number.isFinite(b.value) || b.value < 0)) err(`${at} グラフ「${c.title}」: 棒の値は0以上の数`);
      });
      sec.tables?.forEach((tb) => {
        // 表は caption の出典か、セル・注記の中の [id] のどちらかがあればよい
        const inline = [...tb.rows.flat(), tb.note ?? ''].some((x) => citedIn(x).length > 0);
        useIds(`${at} 表「${tb.caption}」`, tb.sources, !inline);
        tb.rows.forEach((r, i) => {
          if (r.length !== tb.head.length) err(`${at} 表「${tb.caption}」${i + 1}行目: 列の数が見出しと違う`);
          r.forEach((cell) => useText(at, cell));
        });
        if (tb.note) useText(at, tb.note);
      });
      sec.claims?.forEach((c) => {
        if (!c.text.trim()) err(`${at}: 主張の文が空`);
        useText(at, c.body);
        useIds(`${at} 主張「${c.text}」`, c.sources, true);
      });
      sec.faqs?.forEach((f) => {
        if (!f.q.trim() || !f.a.trim()) err(`${at}: よくある質問の問いか答えが空`);
        if (citedIn(f.a).length === 0) err(`${at} 質問「${f.q}」: 答えに出典 [id] がない`);
        useText(at, f.a);
      });
      sec.findings?.forEach((f) => {
        useText(at, f.body);
        useIds(`${at} 研究「${f.title}」`, f.sources, true);
      });
    }

    for (const id of ids) {
      if (!used.has(id)) err(`出典 ${id} がどこからも引用されていない`);
    }
  }

  // 公開前のファクトチェックの記録と中身が合っているか
  errors.push(...checkFactchecks(topics));

  if (errors.length) {
    throw new Error(`トピックのデータに問題がある（${errors.length}件）:\n- ${errors.join('\n- ')}`);
  }
};
