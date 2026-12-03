"""SNSで共有されたときのカード画像（OGP画像, 1200x630）と、ホーム画面用のアイコン（PNG）を作る。

トピックを足したり題名を変えたりしたら手元で実行し、public/og/ の画像をコミットする:
    python3 scripts/og-images.py
Pillow と IPAゴシック（fonts-ipafont-gothic）が要る。画像がないトピックは public/og/default.png を使うので、
実行し忘れてもビルドは落ちない。
"""
import glob
import os
import re
import sys

from PIL import Image, ImageDraw, ImageFont

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, 'public', 'og')
FONT = '/usr/share/fonts/opentype/ipafont-gothic/ipag.ttf'
if not os.path.exists(FONT):
    FONT = '/usr/share/fonts/truetype/fonts-japanese-gothic.ttf'

W, H = 1200, 630
BG, INK, MUTED, ACCENT, RULE = '#f7f5f0', '#1d2125', '#5c636b', '#1f5c57', '#ddd8cd'
SITE_NAME = '乳幼児の安全データ'
TAGLINE = '0〜6歳のリスクを、公的データと研究で短くまとめる'
PAD = 80


def font(size):
    return ImageFont.truetype(FONT, size)


def wrap(draw, text, fnt, width):
    """日本語は文字単位で折り返す（数字はまとめて）。括弧の前や句読点の後で切れるよう少しだけ工夫する"""
    lines, cur = [], ''
    # 数字（1,969 など）は途中で折り返さないよう、ひとかたまりで扱う
    for ch in re.findall(r'[0-9][0-9,.]*[0-9]|.', text):
        if draw.textlength(cur + ch, font=fnt) > width and cur:
            # 行頭に閉じ括弧・句読点を置かない
            if ch in '）」、。・？':
                cur += ch
                continue
            lines.append(cur)
            cur = ch
        else:
            cur += ch
    if cur:
        lines.append(cur)
    return lines


def frame():
    img = Image.new('RGB', (W, H), BG)
    d = ImageDraw.Draw(img)
    d.rectangle([0, 0, W, 14], fill=ACCENT)
    # サイト名（左下）とブランドの四角
    d.rectangle([PAD, H - PAD - 30, PAD + 26, H - PAD - 4], fill=ACCENT)
    d.text((PAD + 44, H - PAD - 36), SITE_NAME, font=font(34), fill=INK)
    d.line([PAD, H - PAD - 70, W - PAD, H - PAD - 70], fill=RULE, width=2)
    return img, d


def title_card(title, path):
    img, d = frame()
    main, sub = title, ''
    m = re.match(r'^(.*?)（(.*)）$', title)
    if m and len(title) > 18:
        main, sub = m.group(1), m.group(2)
    for size in (76, 68, 60, 54):
        fnt = font(size)
        lines = wrap(d, main, fnt, W - PAD * 2)
        if len(lines) <= 3:
            break
    y = PAD + 10
    for line in lines[:3]:
        d.text((PAD, y), line, font=fnt, fill=INK)
        y += int(size * 1.35)
    if sub:
        sf = font(34)
        for line in wrap(d, sub, sf, W - PAD * 2)[:2]:
            d.text((PAD, y + 12), line, font=sf, fill=MUTED)
            y += 48
    # 色数を減らしてファイルを小さくする（単色の図なので見た目は変わらない）
    img.convert('P', palette=Image.Palette.ADAPTIVE, colors=64).save(path, optimize=True)


def default_card(path):
    img, d = frame()
    fnt = font(64)
    y = PAD + 30
    # 読点で区切って2行にする（文字単位の折り返しだと単語の途中で切れる）
    head, _, tail = TAGLINE.partition('、')
    for line in (head + '、', tail):
        d.text((PAD, y), line, font=fnt, fill=INK)
        y += 88
    d.text((PAD, y + 20), '睡眠・事故・病気と予防・食事・発達', font=font(36), fill=MUTED)
    # 色数を減らしてファイルを小さくする（単色の図なので見た目は変わらない）
    img.convert('P', palette=Image.Palette.ADAPTIVE, colors=64).save(path, optimize=True)


def icon(size, path, rounded=True):
    """favicon.svg と同じ図柄（角丸の四角に、しずく形の目印）を PNG で描く"""
    k = 8  # 大きく描いて縮小し、輪郭をなめらかにする
    S = 32 * k
    img = Image.new('RGBA', (S, S), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)
    # iOS は自分で角を丸めるので、ホーム画面用は四角いまま塗る（透明な角が黒く出ないように）
    d.rounded_rectangle([0, 0, S - 1, S - 1], radius=6 * k if rounded else 0, fill=ACCENT)
    # しずく形: 中心(16,14) 半径7 の円と、下の頂点(16,25)へ向かう三角形
    d.ellipse([9 * k, 7 * k, 23 * k, 21 * k], fill='#faf8f4')
    d.polygon([(9.6 * k, 16.8 * k), (22.4 * k, 16.8 * k), (16 * k, 25 * k)], fill='#faf8f4')
    d.ellipse([13.4 * k, 11.4 * k, 18.6 * k, 16.6 * k], fill=ACCENT)
    img.resize((size, size), Image.Resampling.LANCZOS).save(path, optimize=True)


def main():
    os.makedirs(OUT, exist_ok=True)
    pub = os.path.join(ROOT, 'public')
    icon(180, os.path.join(pub, 'apple-touch-icon.png'), rounded=False)
    icon(192, os.path.join(pub, 'icon-192.png'))
    icon(512, os.path.join(pub, 'icon-512.png'))
    default_card(os.path.join(OUT, 'default.png'))
    n = 0
    for f in sorted(glob.glob(os.path.join(ROOT, 'src', 'data', 'topics', '*.ts'))):
        src = open(f, encoding='utf-8').read()
        slug = re.search(r"^\s*slug:\s*'([^']+)'", src, re.M)
        title = re.search(r"^\s*title:\s*'([^']+)'", src, re.M)
        if not slug or not title:
            continue
        title_card(title.group(1), os.path.join(OUT, f'{slug.group(1)}.png'))
        n += 1
    print(f'{n} topic images + default.png -> {OUT}', file=sys.stderr)


if __name__ == '__main__':
    main()
