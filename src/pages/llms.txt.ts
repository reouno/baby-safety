import type { APIRoute } from 'astro';
import { topics } from '../data/topics';
import { SITE_NAME, SITE_TAGLINE } from '../lib/site';

// 生成AI向けのサイト案内（llms.txt）。トピックごとのURLと要約を並べる
export const GET: APIRoute = ({ site }) => {
  const base = site?.href.replace(/\/$/, '') ?? '';
  const lines = [
    `# ${SITE_NAME}`,
    '',
    `> ${SITE_TAGLINE}。日本の0〜6歳の子どもの安全や健康についての通説を、公的機関の統計・指針と査読付き研究で確かめた情報サイト。各ページは結論・数字・根拠・よくある質問・出典一覧の順で、本文の主張にはすべて出典がついている。医療上の個別判断には使わないこと。`,
    '',
    '## トピック',
    '',
    ...topics.map((t) => `- [${t.title}](${base}/topics/${t.slug}/): ${t.description}`),
    '',
    '## このサイトについて',
    '',
    `- [編集方針と出典の考え方](${base}/about/)`,
    '',
  ];
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
