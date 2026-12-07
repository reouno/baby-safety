// Workers の型パッケージを入れずに済むよう、使う分だけ最小限に定義する
export interface D1Result<T> {
  results: T[];
}
export interface D1PreparedStatement {
  bind(...values: unknown[]): D1PreparedStatement;
  run(): Promise<unknown>;
  all<T>(): Promise<D1Result<T>>;
  first<T>(): Promise<T | null>;
}
export interface D1Database {
  prepare(query: string): D1PreparedStatement;
  exec(query: string): Promise<unknown>;
}
export interface Fetcher {
  fetch(request: Request | string): Promise<Response>;
}
export interface ExecutionContext {
  waitUntil(promise: Promise<unknown>): void;
}
export interface Env {
  ASSETS: Fetcher;
  DB?: D1Database;
  /** 修正リクエストを issue にする GitHub のトークン（Issues の読み書きだけ。Secret で設定） */
  GITHUB_TOKEN?: string;
  /** トピックリクエストを書き込むスプレッドシートの Apps Script ウェブアプリの URL（Secret で設定） */
  SHEET_WEBHOOK_URL?: string;
  /** Cloudflare Turnstile（任意）。両方そろったときだけ使う */
  TURNSTILE_SITE_KEY?: string;
  TURNSTILE_SECRET_KEY?: string;
}
