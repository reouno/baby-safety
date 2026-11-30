/**
 * サイトの中身はすべてこの型に沿ったTypeScriptのデータとして書く。
 * 本文中の [id] は出典 id への参照で、ページ上では注番号のリンクになる。
 */

/** 結論の確かさ */
export type Confidence = 'clear' | 'likely' | 'unclear';

export const confidenceLabel: Record<Confidence, string> = {
  clear: '結論がはっきりしている',
  likely: 'おおむね言える',
  unclear: 'まだ結論が出ていない',
};

export const confidenceShort: Record<Confidence, string> = {
  clear: 'はっきり',
  likely: 'おおむね',
  unclear: '結論なし',
};

export interface Source {
  id: string;
  /** 資料名 */
  title: string;
  /** 発行元・著者 */
  publisher: string;
  /** 公表年や対象年 */
  year?: string;
  url: string;
  /** 種類 */
  kind: 'official' | 'statistics' | 'research' | 'guideline';
  note?: string;
}

export const sourceKindLabel: Record<Source['kind'], string> = {
  official: '公的機関',
  statistics: '公的統計',
  research: '研究',
  guideline: '指針・提言',
};

/** ダッシュボードの数字1つ */
export interface Stat {
  label: string;
  value: string;
  unit?: string;
  /** 数字の補足（対象年など） */
  note?: string;
  sources: string[];
}

export interface Bar {
  label: string;
  value: number;
  /** 棒の横に出す文字。なければ value をそのまま出す */
  display?: string;
  highlight?: boolean;
}

export interface ChartSpec {
  title: string;
  unit: string;
  bars: Bar[];
  caption?: string;
  sources: string[];
}

export interface TableSpec {
  caption: string;
  head: string[];
  rows: string[][];
  note?: string;
  sources: string[];
}

/** 研究・調査の結果1件。向きを明示する */
export interface Finding {
  direction: 'supports' | 'against' | 'mixed';
  title: string;
  body: string;
  sources: string[];
}

export const directionLabel: Record<Finding['direction'], string> = {
  supports: '結論を支える',
  against: '結論と逆向き',
  mixed: 'どちらとも言えない',
};

export interface Section {
  id: string;
  heading: string;
  paragraphs?: string[];
  charts?: ChartSpec[];
  tables?: TableSpec[];
  findings?: Finding[];
  bullets?: string[];
}

export interface Topic {
  slug: string;
  title: string;
  /** トップのカード用。1〜2文 */
  summary: string;
  /** トピックページ冒頭の結論。2〜4文 */
  verdict: string;
  confidence: Confidence;
  /** 今日からできること */
  actions: string[];
  /** 冒頭ダッシュボードの数字 */
  stats: Stat[];
  /** 冒頭に出す主グラフ */
  keyChart?: ChartSpec;
  sections: Section[];
  sources: Source[];
  /** 最終確認日 YYYY-MM-DD */
  checked: string;
  /** トップでの並び順 */
  order: number;
  /** メタディスクリプション */
  description: string;
}
