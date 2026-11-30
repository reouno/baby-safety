# CLAUDE.md

このリポジトリで作業するときの決まり。迷ったらここに従う。ここにないことで判断した決まりは、ここに書き足す。

## サイトの目的と読者

- 日本の0〜6歳（未就学児）の保護者向けに、子どもの安全に関する「いま分かっていること」を出典つきでまとめる。
- 読者は忙しい親。スマホで数秒見て結論が分かることを最優先にする。PCでも読みやすく。
- 医療アドバイスはしない。個別の判断は医師・#8000・自治体へ、という立場を崩さない。言い切れないことは言い切らない。

## ページ構成

- トップ（`src/pages/index.astro`）: トピックごとに結論カード（`summary`・確かさバッジ）。
- トピック（`src/pages/topics/[slug].astro`）: 結論 → 今日からできること → 数字（stats・主グラフ）→ 目次 → 根拠の各セクション → 出典一覧 → 免責。この順番は全トピック共通で変えない。
- `about`（このサイトについて）と `404`。

## 内容の決まり

- **主張にはすべて出典をつける。** 本文では `[id]` や `[id1,id2]` で出典 id を書く。表示時に注番号リンクになる。数字・グラフ・表・研究にも `sources` を必ず入れる。
- 出典は一次情報を優先: 公的統計・官公庁 > 学会の指針 > 査読論文。まとめサイトやニュース記事は出典にしない。URL は https。
- **確かさ（confidence）を正直につける。** `clear`（はっきり）/ `likely`（おおむね）/ `unclear`（結論なし）。
- 研究は向き（`supports` / `against` / `mixed`）を明示し、結論に逆向きの結果も載せる。
- 自分で計算した数字（率・倍率など）は、元の数字と計算方法を本文か表の注に書く。
- 確認できていないこと（未読の訂正、集計の範囲外など）はページに書く。隠さない。
- 内容を更新したら `checked`（YYYY-MM-DD）を更新する。
- 文体: 既存ページに合わせて、短く平易なです・ます調。専門用語は初出で言い換える。いちばん大事な部分だけ `**太字**` にできる。

## デザインの決まり

- 色・余白・幅は `src/styles/global.css` の CSS 変数（`--accent`, `--rule`, `--max` など）だけを使う。新しい色を直書きしない。
- 確かさは `.badge.clear/.likely/.unclear`、グラフは `src/components/BarChart.astro` を使う。似た部品を新しく作らない。
- 「AIっぽい」装飾をしない: 絵文字、グラデーション、影の多用、アイコンの羅列、意味のない囲みは入れない。情報は文字・表・棒グラフで見せる。
- クライアント JS は使わない（完全な静的 HTML）。
- モバイル（幅 360px〜）が基準。PC は `--wide` まで広げて段組みを使う。両方で確認する。

## ディレクトリ

```
src/data/types.ts        トピックの型（Topic, Source, Stat …）
src/data/validate.ts     ビルド時のデータ検査（出典の参照・日付・未使用出典など）
src/data/topics/*.ts     トピックごとの中身（1トピック1ファイル）
src/data/topics/index.ts トピックの登録と検査の呼び出し
src/lib/cite.ts          [id] → 注番号リンクの変換
src/lib/site.ts          サイト名などの定数
src/components/          共通部品（BarChart）
src/layouts/Base.astro   共通レイアウト（メタ情報・ヘッダー・フッター）
src/pages/               ページ
scripts/check-links.mjs  ビルド後の内部リンク・アンカー検査
```

## トピックを追加する手順

1. `src/data/topics/<名前>.ts` を作り、既存ファイル（例: `sleep.ts`）と同じ形で `Topic` を export する。`slug` は小文字英数字とハイフン、`order` は他と重ねない。
2. `src/data/topics/index.ts` に import して配列に足す。
3. `npm run build` を通す。データの不備（出典 id の誤り、出典なしの数字、使われていない出典など）はここで落ちるので、メッセージに従って直す。
4. スマホ幅と PC 幅で見た目を確認する。

## コマンド

- `npm run dev`: 開発サーバー
- `npm run build`: 型チェック（astro check + tsc）→ ビルド（データ検査込み）→ 内部リンク検査。**push 前に必ず通す。**
- `npm run typecheck` / `npm run check:links`: それぞれ単体で

## 公開と運用

- `main` に push すると Cloudflare Workers Builds が `npm run build` → `npx wrangler deploy` を実行し、1〜2分で https://baby-safety.surpassone.workers.dev/ に反映される。ビルドが落ちると公開されない。
- GitHub Actions: push・PR ごとに `npm run build`（`.github/workflows/ci.yml`）。出典の外部リンク切れは週1で報告のみ（`external-links.yml`、失敗にはしない）。
- 公開 URL を変えるときは `astro.config.mjs` の `SITE` と `public/robots.txt` を直す。
- テストコードは書かない（静的サイトなので、型・データ検査・リンク検査で担保する）。
- コミットメッセージは日本語で、何を変えたかを1行で。
