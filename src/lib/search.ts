/**
 * トップの検索で使う文字の正規化。索引を作るとき（ビルド時）と入力時（ブラウザ）の両方で同じ関数を使う。
 * 全角半角・大文字小文字・カタカナとひらがな・長音・空白と記号の違いを吸収する。
 */
export const normalize = (s: string): string =>
  s
    .normalize('NFKC')
    .toLowerCase()
    .replace(/[ァ-ヶ]/g, (ch) => String.fromCharCode(ch.charCodeAt(0) - 0x60))
    .replace(/[ー－‐\-・･、。,.!?！？「」『』（）()［］\[\]【】\s　"'“”]/g, '');

/** 検索語を空白で区切ったトークンにする */
export const tokenize = (q: string): string[] =>
  q
    .normalize('NFKC')
    .split(/\s+/)
    .map(normalize)
    .filter(Boolean);

/** 索引の1トピック分。フィールドごとに重みを変える */
export interface SearchEntry {
  slug: string;
  /** [正規化した文字列, 重み] */
  fields: [string, number][];
}

/** 各トークンが少なくとも1フィールドに含まれれば一致。重みの合計を点数にする */
export const score = (entry: SearchEntry, tokens: string[]): number => {
  let total = 0;
  for (const tok of tokens) {
    let best = 0;
    for (const [text, w] of entry.fields) if (w > best && text.includes(tok)) best = w;
    if (best === 0) return 0;
    total += best;
  }
  return total;
};
