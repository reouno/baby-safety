// トピックページの閲覧数を数え、人気順の並び替え用に直近30日の合計を返す Worker。
// 保存するのは「日付・slug・回数」だけ。IP・Cookie・UA は保存しない。
// それ以外のリクエストは静的アセット（dist/）をそのまま返す。

// Workers の型パッケージを入れずに済むよう、使う分だけ最小限に定義する
interface D1Result<T> {
  results: T[];
}
interface D1PreparedStatement {
  bind(...values: unknown[]): D1PreparedStatement;
  run(): Promise<unknown>;
  all<T>(): Promise<D1Result<T>>;
}
interface D1Database {
  prepare(query: string): D1PreparedStatement;
  exec(query: string): Promise<unknown>;
}
interface Fetcher {
  fetch(request: Request): Promise<Response>;
}
interface ExecutionContext {
  waitUntil(promise: Promise<unknown>): void;
}
interface Env {
  ASSETS: Fetcher;
  DB?: D1Database;
}

/** 人気順で集計する日数 */
const DAYS = 30;
const TOPIC_PATH = /^\/topics\/([a-z0-9-]+)\/$/;
const BOT_UA = /bot|crawl|spider|slurp|preview|fetch|headless|lighthouse|python|curl|wget|httpclient|gpt|claude|anthropic|perplexity|bytespider/i;
const CREATE = 'CREATE TABLE IF NOT EXISTS views (day TEXT NOT NULL, slug TEXT NOT NULL, n INTEGER NOT NULL, PRIMARY KEY (day, slug))';

const today = (offsetDays = 0) => new Date(Date.now() - offsetDays * 86_400_000).toISOString().slice(0, 10);

/** テーブルがまだなければ作ってからやり直す */
async function withTable<T>(db: D1Database, run: () => Promise<T>): Promise<T> {
  try {
    return await run();
  } catch (e) {
    if (!String(e).includes('no such table')) throw e;
    await db.exec(CREATE);
    return run();
  }
}

/** 人がブラウザでページを開いたときだけ数える（先読み・ボット・API取得は除く） */
function isHumanPageView(req: Request): boolean {
  const h = req.headers;
  return (
    req.method === 'GET' &&
    h.get('sec-fetch-mode') === 'navigate' &&
    h.get('sec-fetch-dest') === 'document' &&
    !h.get('sec-purpose') &&
    !h.get('purpose') &&
    !BOT_UA.test(h.get('user-agent') ?? '')
  );
}

async function countView(db: D1Database, slug: string): Promise<void> {
  await withTable(db, () =>
    db
      .prepare('INSERT INTO views (day, slug, n) VALUES (?, ?, 1) ON CONFLICT (day, slug) DO UPDATE SET n = n + 1')
      .bind(today(), slug)
      .run(),
  );
}

async function popular(db: D1Database | undefined): Promise<Response> {
  const views: Record<string, number> = {};
  let total = 0;
  if (db) {
    const { results } = await withTable(db, () =>
      db
        .prepare('SELECT slug, SUM(n) AS v FROM views WHERE day >= ? GROUP BY slug')
        .bind(today(DAYS - 1))
        .all<{ slug: string; v: number }>(),
    );
    for (const r of results) {
      views[r.slug] = r.v;
      total += r.v;
    }
  }
  return Response.json(
    { days: DAYS, total, views },
    { headers: { 'cache-control': 'public, max-age=3600', 'x-content-type-options': 'nosniff' } },
  );
}

export default {
  async fetch(req: Request, env: Env, ctx: ExecutionContext): Promise<Response> {
    const url = new URL(req.url);
    if (url.pathname === '/api/popular.json') {
      try {
        return await popular(env.DB);
      } catch {
        // 集計に失敗しても人気順は重要度順で並ぶだけなので、空で返す
        return Response.json({ days: DAYS, total: 0, views: {} });
      }
    }
    const res = await env.ASSETS.fetch(req);
    const m = TOPIC_PATH.exec(url.pathname);
    if (m && res.status === 200 && env.DB && isHumanPageView(req)) {
      // 数えるのに失敗してもページ表示には影響させない
      ctx.waitUntil(countView(env.DB, m[1]!).catch(() => {}));
    }
    return res;
  },
};
