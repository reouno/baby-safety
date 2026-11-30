import type { APIRoute } from 'astro';
import { topics } from '../data/topics';
import { categoryLabel } from '../data/types';
import { normalize, type SearchEntry } from '../lib/search';

/** 本文の [id] と ** を取り除く */
const plain = (s: string) => s.replace(/\[[a-z0-9_,\- ]+\]/gi, '').replace(/\*\*/g, '');

export const GET: APIRoute = () => {
  const entries: SearchEntry[] = topics.map((t) => {
    const body = [
      t.verdict,
      ...t.actions,
      ...t.stats.map((s) => `${s.label} ${s.note ?? ''}`),
      ...t.sections.flatMap((s) => [
        ...(s.paragraphs ?? []),
        ...(s.bullets ?? []),
        ...(s.findings ?? []).flatMap((f) => [f.title, f.body]),
        ...(s.claims ?? []).map((c) => c.body),
        ...(s.faqs ?? []).map((q) => q.a),
        ...(s.tables ?? []).flatMap((tb) => [tb.caption, ...tb.rows.flat()]),
        ...(s.charts ?? []).map((c) => c.title),
      ]),
    ];
    const f = (text: string, w: number): [string, number] => [normalize(plain(text)), w];
    return {
      slug: t.slug,
      fields: [
        f(t.title, 10),
        f(t.keywords.join(' '), 8),
        f(t.sections.flatMap((s) => [s.heading, ...(s.claims ?? []).map((c) => c.text), ...(s.faqs ?? []).map((q) => q.q)]).join(' '), 5),
        f(`${t.summary} ${categoryLabel[t.category]}`, 4),
        f(body.join(' '), 1),
      ],
    };
  });
  return new Response(JSON.stringify(entries), { headers: { 'Content-Type': 'application/json' } });
};
