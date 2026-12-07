// トピックリクエストと修正リクエストの受付。
// - トピックリクエスト（トップの検索が5件以下のとき）: D1 に保存し、Google スプレッドシート（Apps Script）へ追記する
// - 修正リクエスト（各トピックの最下部）: D1 に保存し、GitHub に issue を作る
// 届け先の設定（GITHUB_TOKEN / SHEET_WEBHOOK_URL）がなくても受付と保存はでき、設定されたら cron で送り直す。
// 連投対策: Origin の確認、ダミー欄（hp）、開いてから送るまでの時間、文字数上限、
// IP ごとの1時間の上限と全体の1日の上限、Turnstile（設定したときだけ）。
// IP はそのまま保存せず、乱数の塩を混ぜたハッシュを上限の判定に使い、2時間で消す。

import { normalize } from '../src/lib/search';
import type { D1Database, Env, ExecutionContext } from './types';

const REPO = 'reouno/baby-safety';
export const FIX_LABEL = '修正リクエスト';
const SLUG = /^[a-z0-9-]{1,60}$/;

const LIMITS = {
  topic: { perIpHour: 20, perDay: 300, minMs: 800 },
  fix: { perIpHour: 5, perDay: 30, minMs: 2000 },
} as const;
type Kind = keyof typeof LIMITS;

const SCHEMA = [
  'CREATE TABLE IF NOT EXISTS topic_requests (id INTEGER PRIMARY KEY AUTOINCREMENT, created_at TEXT NOT NULL, keyword TEXT NOT NULL, norm TEXT NOT NULL, note TEXT NOT NULL, hits INTEGER NOT NULL, sent INTEGER NOT NULL DEFAULT 0, tries INTEGER NOT NULL DEFAULT 0, lease_until INTEGER NOT NULL DEFAULT 0)',
  'CREATE TABLE IF NOT EXISTS fix_requests (id INTEGER PRIMARY KEY AUTOINCREMENT, created_at TEXT NOT NULL, slug TEXT NOT NULL, page_title TEXT NOT NULL, body TEXT NOT NULL, issue_url TEXT, sent INTEGER NOT NULL DEFAULT 0, tries INTEGER NOT NULL DEFAULT 0, lease_until INTEGER NOT NULL DEFAULT 0)',
  'CREATE TABLE IF NOT EXISTS form_rate (bucket TEXT PRIMARY KEY, n INTEGER NOT NULL, expires INTEGER NOT NULL)',
  'CREATE TABLE IF NOT EXISTS meta (k TEXT PRIMARY KEY, v TEXT NOT NULL)',
];

let ready: Promise<void> | null = null;
const ensure = (db: D1Database) =>
  (ready ??= (async () => {
    for (const q of SCHEMA) await db.prepare(q).run();
  })().catch((e) => {
    ready = null;
    throw e;
  }));

const nowSec = () => Math.floor(Date.now() / 1000);

/** 受付日時（日本時間）"YYYY-MM-DD HH:mm" */
const jst = () => new Date(Date.now() + 9 * 3600_000).toISOString().slice(0, 16).replace('T', ' ');

const json = (status: number, body: Record<string, unknown>) =>
  Response.json(body, { status, headers: { 'cache-control': 'no-store', 'x-content-type-options': 'nosniff' } });
const fail = (status: number, message: string) => json(status, { ok: false, message });

/** 制御文字を除き、改行をそろえ、前後の空白を落とす */
const clean = (v: unknown, max: number): string | null => {
  if (typeof v !== 'string') return null;
  const s = v
    .replace(/\r\n?/g, '\n')
    // eslint-disable-next-line no-control-regex
    .replace(/[\u0000-\u0009\u000b-\u001f\u007f​-‏‪-‮⁦-⁩]/g, '')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
  return [...s].length > max ? null : s;
};

async function sha(text: string): Promise<string> {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('').slice(0, 24);
}

async function salt(db: D1Database): Promise<string> {
  const fresh = [...crypto.getRandomValues(new Uint8Array(16))].map((b) => b.toString(16).padStart(2, '0')).join('');
  await db.prepare('INSERT OR IGNORE INTO meta (k, v) VALUES (?, ?)').bind('salt', fresh).run();
  return (await db.prepare('SELECT v FROM meta WHERE k = ?').bind('salt').first<{ v: string }>())!.v;
}

/** 回数を1つ増やし、上限を超えたら false */
async function bump(db: D1Database, bucket: string, limit: number, ttlSec: number): Promise<boolean> {
  const row = await db
    .prepare(
      'INSERT INTO form_rate (bucket, n, expires) VALUES (?, 1, ?) ON CONFLICT (bucket) DO UPDATE SET n = n + 1 RETURNING n',
    )
    .bind(bucket, nowSec() + ttlSec)
    .first<{ n: number }>();
  return (row?.n ?? 0) <= limit;
}

async function withinLimits(db: D1Database, req: Request, kind: Kind): Promise<boolean> {
  const lim = LIMITS[kind];
  const now = new Date();
  const hour = now.toISOString().slice(0, 13);
  const day = now.toISOString().slice(0, 10);
  const ip = req.headers.get('cf-connecting-ip') ?? 'unknown';
  const id = await sha(`${await salt(db)}|${ip}`);
  return (
    (await bump(db, `ip:${kind}:${hour}:${id}`, lim.perIpHour, 3600)) &&
    (await bump(db, `all:${kind}:${day}`, lim.perDay, 26 * 3600))
  );
}

async function turnstileOk(env: Env, req: Request, token: unknown): Promise<boolean> {
  if (!env.TURNSTILE_SITE_KEY || !env.TURNSTILE_SECRET_KEY) return true;
  if (typeof token !== 'string' || !token || token.length > 4096) return false;
  const form = new FormData();
  form.append('secret', env.TURNSTILE_SECRET_KEY);
  form.append('response', token);
  const ip = req.headers.get('cf-connecting-ip');
  if (ip) form.append('remoteip', ip);
  try {
    const r = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', { method: 'POST', body: form });
    const d = (await r.json()) as { success?: boolean };
    return d.success === true;
  } catch {
    return false;
  }
}

export function formConfig(env: Env): Response {
  return Response.json(
    { turnstile: env.TURNSTILE_SITE_KEY && env.TURNSTILE_SECRET_KEY ? env.TURNSTILE_SITE_KEY : null },
    { headers: { 'cache-control': 'public, max-age=300', 'x-content-type-options': 'nosniff' } },
  );
}

/** 受付に共通の確認。問題なければ本文の JSON、だめなら返す Response */
async function precheck(
  req: Request,
  env: Env,
  kind: Kind,
): Promise<{ data: Record<string, unknown>; db: D1Database } | Response> {
  if (req.method !== 'POST') return fail(405, '送り方が正しくない');
  const url = new URL(req.url);
  if (req.headers.get('origin') !== url.origin) return fail(403, 'このサイトのフォームから送ってほしい');
  if (!(req.headers.get('content-type') ?? '').startsWith('application/json')) return fail(415, '送り方が正しくない');
  if (!env.DB) return fail(503, 'いまは受け付けられない。時間をおいて試してほしい');
  const raw = await req.text();
  if (raw.length > 16_000) return fail(413, '長すぎる');
  let data: Record<string, unknown>;
  try {
    data = JSON.parse(raw) as Record<string, unknown>;
  } catch {
    return fail(400, '送り方が正しくない');
  }
  if (typeof data !== 'object' || data === null) return fail(400, '送り方が正しくない');
  // ダミー欄が埋まっていたらボットとみなし、受け付けたふりをする
  if (typeof data.hp === 'string' && data.hp !== '') return json(200, { ok: true });
  if (typeof data.t !== 'number' || data.t < LIMITS[kind].minMs) return fail(400, '少し待ってから送ってほしい');
  if (!(await turnstileOk(env, req, data.turnstile))) return fail(400, '確認が済んでいない。もう一度試してほしい');
  await ensure(env.DB);
  if (!(await withinLimits(env.DB, req, kind))) return fail(429, '送信が多すぎる。時間をおいて試してほしい');
  return { data, db: env.DB };
}

// ---------- トピックリクエスト ----------

export async function topicRequest(req: Request, env: Env, ctx: ExecutionContext): Promise<Response> {
  const pre = await precheck(req, env, 'topic');
  if (pre instanceof Response) return pre;
  const { data, db } = pre;
  const keyword = clean(data.keyword, 50)?.replace(/\s+/g, ' ');
  const note = clean(data.note, 500);
  const hits = data.hits;
  if (!keyword) return fail(400, 'キーワードがない、または長すぎる');
  if (note === null) return fail(400, '内容は500字までにしてほしい');
  if (typeof hits !== 'number' || !Number.isInteger(hits) || hits < 0 || hits > 5) return fail(400, '送り方が正しくない');
  await db
    .prepare('INSERT INTO topic_requests (created_at, keyword, norm, note, hits) VALUES (?, ?, ?, ?, ?)')
    .bind(jst(), keyword, normalize(keyword) || keyword, note, hits)
    .run();
  ctx.waitUntil(deliverTopics(env, db).catch(() => {}));
  return json(200, { ok: true });
}

interface TopicRow {
  id: number;
  created_at: string;
  keyword: string;
  norm: string;
  note: string;
  hits: number;
}

/** 未送信のトピックリクエストをまとめてスプレッドシートへ送る */
async function deliverTopics(env: Env, db: D1Database): Promise<void> {
  if (!env.SHEET_WEBHOOK_URL) return;
  const now = nowSec();
  const { results: rows } = await db
    .prepare(
      `UPDATE topic_requests SET lease_until = ?, tries = tries + 1
       WHERE id IN (SELECT id FROM topic_requests WHERE sent = 0 AND tries < 20 AND lease_until < ? ORDER BY id LIMIT 100)
       RETURNING id, created_at, keyword, norm, note, hits`,
    )
    .bind(now + 120, now)
    .all<TopicRow>();
  if (!rows.length) return;
  rows.sort((a, b) => a.id - b.id);
  const res = await fetch(env.SHEET_WEBHOOK_URL, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ rows }),
    redirect: 'follow',
  });
  const body = (await res.json().catch(() => null)) as { ok?: boolean } | null;
  if (!res.ok || body?.ok !== true) throw new Error(`sheet ${res.status}`);
  await db
    .prepare(`UPDATE topic_requests SET sent = 1 WHERE id IN (${rows.map(() => '?').join(',')})`)
    .bind(...rows.map((r) => r.id))
    .run();
}

// ---------- 修正リクエスト ----------

/** issue のタイトル。`[slug] 修正リクエスト: ` までは固定で、同じトピックの issue をこの前置きで検索できる */
export const fixTitlePrefix = (slug: string) => `[${slug}] ${FIX_LABEL}: `;

const summarize = (body: string): string => {
  const line =
    body
      .split('\n')
      .map((l) => l.replace(/^[\s・\-*•●◦]+/, '').replace(/\s+/g, ' ').trim())
      .find(Boolean) ?? '';
  const chars = [...line];
  return chars.length > 40 ? chars.slice(0, 40).join('') + '…' : line;
};

/** 利用者が書いた文を、メンション・画像・HTML・見出しにならない Markdown の引用にする */
const quote = (body: string): string =>
  body
    .split('\n')
    .map((l) => {
      const s = l
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/`/g, "'")
        .replace(/@/g, '@​')
        .replace(/!\[/g, '!\\[')
        .replace(/https?:\/\/[^\s'"]+/g, (u) => '`' + u + '`')
        .replace(/^(#+)/, '\\$1');
      return '> ' + s;
    })
    .join('\n');

async function pageTitle(env: Env, origin: string, slug: string): Promise<string | null> {
  const res = await env.ASSETS.fetch(new Request(`${origin}/topics/${slug}/`));
  if (res.status !== 200) return null;
  const html = await res.text();
  const m = /<h1[^>]*>([\s\S]*?)<\/h1>/.exec(html);
  return m ? m[1]!.replace(/<[^>]+>/g, '').trim() : slug;
}

export async function fixRequest(req: Request, env: Env, ctx: ExecutionContext): Promise<Response> {
  const pre = await precheck(req, env, 'fix');
  if (pre instanceof Response) return pre;
  const { data, db } = pre;
  const slug = typeof data.slug === 'string' && SLUG.test(data.slug) ? data.slug : null;
  const body = clean(data.body, 2000);
  if (!slug) return fail(400, 'ページが分からない');
  if (!body || [...body].length < 5) return fail(400, '内容を5字以上書いてほしい');
  const title = await pageTitle(env, new URL(req.url).origin, slug);
  if (title === null) return fail(400, 'ページが見つからない');
  await db
    .prepare('INSERT INTO fix_requests (created_at, slug, page_title, body) VALUES (?, ?, ?, ?)')
    .bind(jst(), slug, title, body)
    .run();
  ctx.waitUntil(deliverFixes(env, db, new URL(req.url).origin).catch(() => {}));
  return json(200, { ok: true });
}

export interface FixRow {
  id: number;
  created_at: string;
  slug: string;
  page_title: string;
  body: string;
}

const SITE_ORIGIN = 'https://baby-safety.surpassone.workers.dev';

export const buildIssue = (r: FixRow, origin = SITE_ORIGIN) => ({
  title: fixTitlePrefix(r.slug) + summarize(r.body),
  body: [
    `**ページ**: ${r.page_title}`,
    `${origin}/topics/${r.slug}/`,
    '',
    '**内容**',
    quote(r.body),
    '',
    '---',
    `サイトの修正リクエストから自動で作成（受付 ${r.created_at} JST）`,
  ].join('\n'),
  labels: [FIX_LABEL],
});

/** 未送信の修正リクエストを1件ずつ GitHub の issue にする */
async function deliverFixes(env: Env, db: D1Database, origin = SITE_ORIGIN): Promise<void> {
  if (!env.GITHUB_TOKEN) return;
  const now = nowSec();
  const { results: rows } = await db
    .prepare(
      `UPDATE fix_requests SET lease_until = ?, tries = tries + 1
       WHERE id IN (SELECT id FROM fix_requests WHERE sent = 0 AND tries < 8 AND lease_until < ? ORDER BY id LIMIT 10)
       RETURNING id, created_at, slug, page_title, body`,
    )
    .bind(now + 120, now)
    .all<FixRow>();
  rows.sort((a, b) => a.id - b.id);
  for (const r of rows) {
    const issue = buildIssue(r, origin);
    const res = await fetch(`https://api.github.com/repos/${REPO}/issues`, {
      method: 'POST',
      headers: {
        authorization: `Bearer ${env.GITHUB_TOKEN}`,
        accept: 'application/vnd.github+json',
        'x-github-api-version': '2022-11-28',
        'user-agent': 'baby-safety-worker',
        'content-type': 'application/json',
      },
      body: JSON.stringify(issue),
    });
    if (!res.ok) continue;
    const d = (await res.json()) as { html_url?: string };
    await db.prepare('UPDATE fix_requests SET sent = 1, issue_url = ? WHERE id = ?').bind(d.html_url ?? '', r.id).run();
  }
}

/** cron: 送れていないものを送り直し、期限切れの回数記録を消す */
export async function retryAll(env: Env): Promise<void> {
  if (!env.DB) return;
  await ensure(env.DB);
  await env.DB.prepare('DELETE FROM form_rate WHERE expires < ?').bind(nowSec()).run();
  await Promise.allSettled([deliverTopics(env, env.DB), deliverFixes(env, env.DB)]);
}
