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
  kind: 'official' | 'statistics' | 'research' | 'guideline' | 'organization';
  note?: string;
}

export const sourceKindLabel: Record<Source['kind'], string> = {
  official: '公的機関',
  statistics: '公的統計',
  research: '研究',
  guideline: '指針・提言',
  organization: '民間団体の資料',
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

/** よく聞く主張の判定 */
export type ClaimRating = 'supported' | 'partly' | 'unsupported' | 'contradicted';

export const claimRatingLabel: Record<ClaimRating, string> = {
  supported: '根拠あり',
  partly: '一部は正しい',
  unsupported: '根拠がない・弱い',
  contradicted: '根拠は逆を示す',
};

/** SNS などでよく聞く主張1件と、根拠から言えること */
export interface Claim {
  /** 主張そのもの（「〜すべき」「〜は危ない」など、世間で言われている形で） */
  text: string;
  rating: ClaimRating;
  /** 判定の理由。[id] で出典を書く */
  body: string;
  sources: string[];
}

/**
 * よくある質問1件。家庭ごとの条件の違い（ミルクか母乳か、早産、海外生まれ、きょうだい、
 * 保育園かどうかなど）で結論が変わるか・どうすればよいかに、出典つきで短く答える。
 */
export interface Faq {
  /** 親が実際に持つ疑問の形で */
  q: string;
  /** 1〜3文。[id] で出典を必ず書く */
  a: string;
}

export interface Section {
  id: string;
  heading: string;
  paragraphs?: string[];
  charts?: ChartSpec[];
  tables?: TableSpec[];
  findings?: Finding[];
  claims?: Claim[];
  faqs?: Faq[];
  bullets?: string[];
}

/** トップで絞り込みに使う分類 */
export type Category = 'sleep' | 'accident' | 'health' | 'food' | 'growth' | 'money';

export const categoryLabel: Record<Category, string> = {
  sleep: '睡眠',
  accident: '事故・けが',
  health: '病気・予防',
  food: '食事・栄養',
  growth: '発達・育て方',
  money: 'お金・制度',
};

/** トップで絞り込みに使う対象年齢。0歳＝乳児、1〜2歳、3〜6歳（未就学） */
export type AgeGroup = 'infant' | 'toddler' | 'preschool';

export const ageGroups: AgeGroup[] = ['infant', 'toddler', 'preschool'];

export const ageGroupLabel: Record<AgeGroup, string> = {
  infant: '0歳',
  toddler: '1〜2歳',
  preschool: '3〜6歳',
};

/** 対象年齢の表示。続いている区分は「0〜2歳」のようにまとめる */
export const ageRangeLabel = (ages: AgeGroup[]): string => {
  const idx = ageGroups.map((a, i) => (ages.includes(a) ? i : -1)).filter((i) => i >= 0);
  const from = ['0', '1', '3'];
  const to = ['0', '2', '6'];
  const contiguous = idx.every((v, i) => i === 0 || v === idx[i - 1] + 1);
  if (!contiguous) return idx.map((i) => ageGroupLabel[ageGroups[i]]).join('・');
  const a = idx[0];
  const b = idx.at(-1)!;
  return a === b ? ageGroupLabel[ageGroups[a]] : `${from[a]}〜${to[b]}歳`;
};

export interface Topic {
  slug: string;
  title: string;
  /** トップのカード用。1〜2文 */
  summary: string;
  /** トピックページ冒頭の結論。2〜4文 */
  verdict: string;
  confidence: Confidence;
  category: Category;
  /** 主に当てはまる年齢。トップの年齢の絞り込みに使う */
  ages: AgeGroup[];
  /**
   * 検索用の言い換え。タイトルや本文に出ない呼び方・略語・ひらがな表記などを入れる。
   * 例: ['乳幼児突然死症候群', 'うつぶせ寝', 'ねんね', '添い寝']
   */
  keywords: string[];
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
