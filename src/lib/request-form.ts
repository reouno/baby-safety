/**
 * トピックリクエスト・修正リクエストのダイアログ（RequestDialog.astro）を動かす共通処理。
 * 送信先は Worker の /api/topic-request と /api/fix-request。
 */

interface Turnstile {
  render(el: HTMLElement, opts: { sitekey: string; language?: string; size?: string }): string;
  reset(id: string): void;
  getResponse(id: string): string | undefined;
}
declare global {
  interface Window {
    turnstile?: Turnstile;
  }
}

let siteKey: Promise<string | null> | null = null;
const loadSiteKey = () =>
  (siteKey ??= fetch('/api/form-config')
    .then((r) => r.json())
    .then((d: { turnstile?: string | null }) => d.turnstile ?? null)
    .catch(() => null));

let script: Promise<Turnstile | null> | null = null;
const loadTurnstile = () =>
  (script ??= new Promise((resolve) => {
    const s = document.createElement('script');
    s.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
    s.async = true;
    s.onload = () => resolve(window.turnstile ?? null);
    s.onerror = () => resolve(null);
    document.head.append(s);
  }));

export interface RequestDialog {
  /** 開く。payload は送る直前に呼ばれ、送る中身（hp・t・turnstile 以外）を返す */
  open(payload: () => Record<string, unknown>): void;
}

export function setupRequestDialog(dialog: HTMLDialogElement, endpoint: string): RequestDialog {
  const form = dialog.querySelector<HTMLFormElement>('.req-form')!;
  const done = dialog.querySelector<HTMLElement>('.req-done')!;
  const status = dialog.querySelector<HTMLElement>('.req-status')!;
  const submit = dialog.querySelector<HTMLButtonElement>('.req-submit')!;
  const tsBox = dialog.querySelector<HTMLElement>('.req-ts')!;
  const hp = form.querySelector<HTMLInputElement>('input[name="hp"]')!;
  let openedAt = 0;
  let payload: () => Record<string, unknown> = () => ({});
  let widget: string | null = null;
  let ts: Turnstile | null = null;

  dialog.querySelectorAll('.req-close').forEach((b) => b.addEventListener('click', () => dialog.close()));
  // ダイアログの外側（背景）を押したら閉じる
  dialog.addEventListener('click', (e) => {
    if (e.target === dialog) dialog.close();
  });

  const prepareTurnstile = async () => {
    const key = await loadSiteKey();
    if (!key) return;
    ts ??= await loadTurnstile();
    if (!ts) return;
    if (widget === null) widget = ts.render(tsBox, { sitekey: key, language: 'ja', size: 'flexible' });
    else ts.reset(widget);
  };

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!form.reportValidity()) return;
    submit.disabled = true;
    status.textContent = '送っている…';
    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          ...payload(),
          hp: hp.value,
          t: Date.now() - openedAt,
          turnstile: ts && widget !== null ? ts.getResponse(widget) ?? '' : undefined,
        }),
      });
      const d = (await res.json().catch(() => ({}))) as { ok?: boolean; message?: string };
      if (res.ok && d.ok) {
        form.reset();
        form.hidden = true;
        done.hidden = false;
        done.querySelector<HTMLButtonElement>('.req-close')?.focus();
      } else {
        status.textContent = d.message ?? 'うまく送れなかった。時間をおいて試してほしい';
        if (ts && widget !== null) ts.reset(widget);
      }
    } catch {
      status.textContent = 'うまく送れなかった。通信を確かめてほしい';
    } finally {
      submit.disabled = false;
    }
  });

  return {
    open(p) {
      payload = p;
      form.hidden = false;
      done.hidden = true;
      status.textContent = '';
      openedAt = Date.now();
      dialog.showModal();
      void prepareTurnstile();
    },
  };
}
