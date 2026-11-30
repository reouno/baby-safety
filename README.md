# 乳幼児の安全データ

乳幼児（0〜6歳・未就学児）の育児で気になるリスクを、日本の公的統計・指針と研究にもとづいて、トピックごとに短い結論でまとめる静的サイト。

- トップ：トピックごとの結論カード
- 各トピック：結論 → 今日からできること → 数字（ダッシュボード）→ 詳しい根拠 → 出典一覧
- すべての数字・主張に出典を付ける。本文の `[id]` は出典 id への参照で、存在しない id があるとビルドが失敗する

## 技術

- [Astro](https://astro.build/) + TypeScript、全ページ静的生成（SSG）
- クライアント側の JavaScript なし（グラフもビルド時に HTML/CSS で描画）
- デプロイ先：Cloudflare Workers（静的アセット、無料枠）

## 開発

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # 型チェック + データ検査 + dist/ に出力 + 内部リンク検査
```

## 中身の書き方

トピックは `src/data/topics/*.ts` に1ファイルずつ、`src/data/types.ts` の `Topic` 型で書き、`src/data/topics/index.ts` に登録する。

- `summary`：トップのカード用（1〜2文）
- `verdict`：トピック冒頭の結論（2〜4文）
- `confidence`：`clear`（はっきり）/ `likely`（おおむね）/ `unclear`（結論なし）
- `stats` / `keyChart`：冒頭のダッシュボード
- `sections[].findings`：研究結果。`direction` で結論を支える・逆向き・どちらとも言えない、を明示
- `sources`：出典。公的統計・公的機関・指針・研究の4種類

## Cloudflare へのデプロイ

Workers の静的アセットとして `dist/` を配信する（設定は `wrangler.jsonc`）。

1. Cloudflare ダッシュボード → Workers & Pages → 作成 → このリポジトリを選ぶ
2. プロジェクト名: `baby-safety`（`wrangler.jsonc` の `name` と同じにする）
3. ビルドコマンド: `npm run build` / デプロイコマンド: `npx wrangler deploy`
4. 公開URLや独自ドメインが決まったら `astro.config.mjs` の `SITE`（または環境変数 `SITE_URL`）と `public/robots.txt` を更新

## 免責

一般向けの情報で、医師の診断や助言に代わるものではありません。
