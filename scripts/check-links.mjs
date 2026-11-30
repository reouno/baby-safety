// dist/ の中の内部リンクとページ内アンカー（#id）が実在するかを確かめる。
// 外部リンクは見ない（官公庁サイトはボットを弾くことがあるため。外部は CI の週1チェックで見る）。
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, relative, posix } from 'node:path';

const DIST = new URL('../dist/', import.meta.url).pathname;
if (!existsSync(DIST)) {
  console.error('dist/ がない。先に astro build を実行する');
  process.exit(1);
}

const walk = (dir) =>
  readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });

const files = walk(DIST);
const htmlFiles = files.filter((f) => f.endsWith('.html'));
const idsOf = new Map(); // 公開パス -> Set<id>
const pathOf = (file) => {
  const rel = '/' + relative(DIST, file).split('\\').join('/');
  return rel.endsWith('/index.html') ? rel.slice(0, -'index.html'.length) : rel;
};
for (const f of htmlFiles) {
  const html = readFileSync(f, 'utf8');
  idsOf.set(pathOf(f), new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])));
}
const assets = new Set(files.map((f) => '/' + relative(DIST, f).split('\\').join('/')));

const errors = [];
for (const f of htmlFiles) {
  const from = pathOf(f);
  const html = readFileSync(f, 'utf8');
  for (const m of html.matchAll(/\s(?:href|src)="([^"]+)"/g)) {
    const raw = m[1].replace(/&amp;/g, '&');
    if (/^(https?:|mailto:|tel:|data:)/.test(raw) || raw.startsWith('//')) continue;
    const [pathPart, hash] = raw.split('#');
    let target = pathPart === '' ? from : posix.resolve(posix.dirname(from.endsWith('/') ? from + 'x' : from), pathPart.split('?')[0]);
    if (pathPart.endsWith('/') && !target.endsWith('/')) target += '/';
    const isPage = idsOf.has(target);
    if (!isPage && !assets.has(target)) {
      errors.push(`${from}: リンク先がない ${raw}`);
      continue;
    }
    if (hash && isPage && !idsOf.get(target).has(decodeURIComponent(hash))) {
      errors.push(`${from}: アンカーがない ${raw}`);
    }
  }
  // 出典の [id] が番号に置き換わらず、そのまま表示されている所がないか
  const text = html.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<[^>]+>/g, '');
  for (const m of text.matchAll(/\[[a-z][a-z0-9_]*(?:, ?[a-z][a-z0-9_]*)*\]/g)) {
    errors.push(`${from}: 出典の記号がそのまま出ている ${m[0]}`);
  }
}

if (errors.length) {
  console.error(`内部リンクの問題（${errors.length}件）:\n- ${errors.join('\n- ')}`);
  process.exit(1);
}
console.log(`内部リンクOK（${htmlFiles.length}ページ）`);
