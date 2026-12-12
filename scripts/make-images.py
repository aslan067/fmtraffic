"""Builds the site's product and category images. Needs Python 3 with Pillow and numpy.

  python3 scripts/make-images.py

1. Every photo in public/products is trimmed to the product, put on a pure white
   square of 640 px with the same margin, so all product cards look alike.
   Photos that are not cut-outs (no plain background) are only cropped square.
2. A 4:3 cover for each category is written to public/categories/<slug>.webp:
   three products of the category on a light background with a
   traffic-yellow / navy hazard stripe. Covers have no text, so one image
   serves all four languages.
Running it again gives the same result.
"""
import json, os, subprocess, sys
import numpy as np
from PIL import Image, ImageDraw, ImageFilter

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PROD = os.path.join(ROOT, 'public', 'products')
COVERS = os.path.join(ROOT, 'public', 'categories')
SIZE, MARGIN = 640, 0.08
NAVY, YELLOW = (15, 42, 68), (247, 181, 0)
SENTINEL = (255, 0, 255)


def background_mask(im):
    """True where the pixel belongs to the plain background around the product."""
    rgb = im.convert('RGB')
    filled = rgb.copy()
    w, h = rgb.size
    seeds = [(x, y) for x in (0, w // 4, w // 2, 3 * w // 4, w - 1) for y in (0, h - 1)]
    seeds += [(x, y) for y in (h // 4, h // 2, 3 * h // 4) for x in (0, w - 1)]
    for s in seeds:
        r, g, b = filled.getpixel(s)
        if (r, g, b) == SENTINEL:
            continue
        if min(r, g, b) < 200 or max(r, g, b) - min(r, g, b) > 25:
            continue  # not a light, plain background at this seed
        ImageDraw.floodfill(filled, s, SENTINEL, thresh=22)
    a = np.asarray(filled)
    return (a[:, :, 0] == 255) & (a[:, :, 1] == 0) & (a[:, :, 2] == 255)


def is_cutout(mask):
    return mask.mean() > 0.18


def bbox(mask):
    ys, xs = np.where(~mask)
    return xs.min(), ys.min(), xs.max() + 1, ys.max() + 1


def cutout_rgba(im, mask):
    """Product with a transparent background, trimmed to its edges."""
    rgba = im.convert('RGBA')
    alpha = Image.fromarray(np.where(mask, 0, 255).astype('uint8'))
    alpha = alpha.filter(ImageFilter.MinFilter(3)).filter(ImageFilter.GaussianBlur(0.8))
    rgba.putalpha(alpha)
    return rgba.crop(bbox(mask))


def normalise_product(path):
    im = Image.open(path).convert('RGB')
    mask = background_mask(im)
    if not is_cutout(mask):
        side = min(im.size)
        l, t = (im.width - side) // 2, (im.height - side) // 2
        out = im.crop((l, t, l + side, t + side)).resize((SIZE, SIZE), Image.LANCZOS)
    else:
        prod = cutout_rgba(im, mask)
        inner = int(SIZE * (1 - 2 * MARGIN))
        scale = min(inner / prod.width, inner / prod.height)
        prod = prod.resize((max(1, round(prod.width * scale)), max(1, round(prod.height * scale))), Image.LANCZOS)
        out = Image.new('RGB', (SIZE, SIZE), (255, 255, 255))
        out.paste(prod, ((SIZE - prod.width) // 2, (SIZE - prod.height) // 2), prod)
    out.save(path, 'WEBP', quality=86, method=6)


def load_categories():
    js = ("import('" + os.path.join(ROOT, 'lib', 'catalog.js') + "').then(m => console.log(JSON.stringify("
          "m.CATEGORIES.map(c => ({ slug: c.slug, image: c.image, products: c.products.map(p => p.image).filter(Boolean) })))))")
    res = subprocess.run(['node', '--no-warnings', '-e', js], capture_output=True, text=True, check=True)
    return json.loads(res.stdout)


def soft_shadow(w, h):
    sh = Image.new('L', (w, h), 0)
    ImageDraw.Draw(sh).ellipse((0, 0, w - 1, h - 1), fill=70)
    return sh.filter(ImageFilter.GaussianBlur(h / 3))


# Products shown on each category cover, main product first. A category that is not
# listed uses its catalogue image and the next two products with a photo.
COVER_PICKS = {
    'delineators': ['delineator-75-tpu', 'delin-white', 'delineator-45-tpu'],
    'traffic-cones': ['cone-weighted-base', 'cone-catseye', 'cone-sign'],
    'speed-bumps': ['speed-bump-rubber', 'speed-bump-plastic', 'cable-protector'],
    'barriers': ['panel-barrier', 'island-barrier-120-solar', 'queue-barrier'],
    'line-marking': ['glass-beads-25kg', 'stencil-arrow', 'stencil-digits'],
    'warning-lights': ['solar-flasher-triangle', 'solar-flasher-round', 'light-baton'],
    'parking': ['parking-barrier-lockable', 'steel-bollard', 'wheel-stop-rubber'],
    'road-studs': ['stud-solar', 'stud-plastic', 'stud-flexible'],
    'safety-mirrors': ['mirror-round', 'mirror-rect', 'mirror-dome-half'],
    'column-protection': ['column-guard', 'column-guard-oval', 'foam-guard'],
    'safety-tapes': ['tape-reflective', 'tape-floor', 'tape-antislip-yb'],
}
# Target heights (fraction of the cover) for the main product and the others. When the
# products are too wide to fit side by side at these heights, all shrink together.
HEIGHTS = [.70, .48, .40]


def make_cover(cat, W=960, H=720):
    S = 2  # draw at double size, then scale down for clean edges
    W2, H2 = W * S, H * S
    top, bottom = np.array((255, 255, 255)), np.array((232, 236, 241))
    grad = np.linspace(0, 1, H2)[:, None, None] ** 1.6 * (bottom - top) + top
    bg = Image.fromarray(np.broadcast_to(grad, (H2, W2, 3)).astype('uint8'))
    d = ImageDraw.Draw(bg)
    # traffic-yellow and navy hazard stripe along the bottom
    band = int(H2 * .05)
    d.rectangle((0, H2 - band, W2, H2), fill=NAVY)
    for x in range(-band * 2, W2 + band * 2, band * 2):
        d.polygon([(x, H2), (x + band, H2), (x + band * 2, H2 - band), (x + band, H2 - band)], fill=YELLOW)

    names = COVER_PICKS.get(cat['slug']) or list(dict.fromkeys([cat['image']] + cat['products']))[:3]
    names = [n for n in names if os.path.exists(os.path.join(PROD, n + '.webp'))][:3]
    floor = H2 - band - int(H2 * .08)
    prods = []
    for n in names:
        im = Image.open(os.path.join(PROD, n + '.webp')).convert('RGB')
        mask = background_mask(im)
        if is_cutout(mask):
            prod = cutout_rgba(im, mask)
        else:  # a photo: show it as a rounded tile
            side = min(im.size)
            prod = im.crop(((im.width - side) // 2, (im.height - side) // 2, (im.width + side) // 2, (im.height + side) // 2)).convert('RGBA')
            rm = Image.new('L', prod.size, 0)
            ImageDraw.Draw(rm).rounded_rectangle((0, 0, side - 1, side - 1), radius=side // 14, fill=255)
            prod.putalpha(rm)
        prods.append(prod)
    gap = W2 * .035
    heights = [H2 * HEIGHTS[i] for i in range(len(prods))]
    widths = [h * p.width / p.height for h, p in zip(heights, prods)]
    # a very wide product (a speed bump, a tape roll) would leave the others tiny
    widths = [min(w, W2 * (.56 if i == 0 else .30)) for i, w in enumerate(widths)]
    total = sum(widths) + gap * (len(prods) - 1)
    k = min(1, W2 * .9 / total)
    widths = [w * k for w in widths]
    x = (W2 - (sum(widths) + gap * (len(prods) - 1))) / 2
    placed = []
    for prod, w in zip(prods, widths):
        scale = w / prod.width
        prod = prod.resize((max(1, round(prod.width * scale)), max(1, round(prod.height * scale))), Image.LANCZOS)
        placed.append((prod, x))
        x += w + gap
    for prod, left in reversed(placed):
        cx = left + prod.width / 2
        sw, shh = int(prod.width * .92), max(10, int(prod.width * .10))
        bg.paste(Image.new('RGB', (sw, shh), (40, 50, 60)), (int(cx - sw / 2), floor - shh // 2), soft_shadow(sw, shh))
        bg.paste(prod, (int(left), floor - prod.height), prod)
    return bg.resize((W, H), Image.LANCZOS)


def main():
    for f in sorted(os.listdir(PROD)):
        if f.endswith('.webp'):
            normalise_product(os.path.join(PROD, f))
    os.makedirs(COVERS, exist_ok=True)
    for cat in load_categories():
        make_cover(cat).save(os.path.join(COVERS, cat['slug'] + '.webp'), 'WEBP', quality=84, method=6)
        print('cover', cat['slug'])


if __name__ == '__main__':
    main()
