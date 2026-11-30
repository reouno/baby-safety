// @ts-check
import { readdirSync, readFileSync } from 'node:fs';
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// 独自ドメインを付けたらここを変える
const SITE = process.env.SITE_URL ?? 'https://baby-safety.surpassone.workers.dev';

// サイトマップの lastmod 用に、各トピックの最終確認日（checked）を読む
const dir = new URL('./src/data/topics/', import.meta.url);
/** @type {Map<string, string>} */
const checked = new Map();
for (const f of readdirSync(dir).filter((f) => f.endsWith('.ts') && f !== 'index.ts')) {
  const src = readFileSync(new URL(f, dir), 'utf8');
  const slug = src.match(/^\s*slug:\s*'([^']+)'/m)?.[1];
  const date = src.match(/^\s*checked:\s*'(\d{4}-\d{2}-\d{2})'/m)?.[1];
  if (slug && date) checked.set(`/topics/${slug}/`, date);
}
const latest = [...checked.values()].sort().at(-1);

export default defineConfig({
  site: SITE,
  output: 'static',
  trailingSlash: 'always',
  build: { format: 'directory' },
  integrations: [
    sitemap({
      serialize(item) {
        const path = new URL(item.url).pathname;
        const date = checked.get(path) ?? (path === '/' ? latest : undefined);
        return date ? { ...item, lastmod: date } : item;
      },
    }),
  ],
});
