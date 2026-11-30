import type { Source } from '../data/types';

const escapeHtml = (s: string): string =>
  s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

/** 出典 id → 注番号（ページ内の並び順） */
export const numbering = (sources: Source[]): Map<string, number> =>
  new Map(sources.map((s, i) => [s.id, i + 1]));

/**
 * 本文の [id] や [id1,id2] を注番号のリンクに置き換え、**強調** を <strong> にする。
 * 未知の id はビルドを止める（出典漏れを防ぐため）。
 */
export const renderText = (text: string, nums: Map<string, number>): string => {
  let html = escapeHtml(text);
  html = html.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
  html = html.replace(/\[([a-z0-9_,\- ]+)\]/gi, (_, ids: string) => {
    const links = ids
      .split(',')
      .map((id) => id.trim())
      .map((id) => {
        const n = nums.get(id);
        if (n === undefined) throw new Error(`出典 id が見つからない: ${id}`);
        return `<a href="#src-${id}" class="cite" aria-label="出典${n}">${n}</a>`;
      });
    return `<sup class="cites">${links.join('')}</sup>`;
  });
  return html;
};

/** 出典 id の配列を注番号のリンクに */
export const renderCites = (ids: string[], nums: Map<string, number>): string =>
  ids.length ? renderText(`[${ids.join(',')}]`, nums) : '';
