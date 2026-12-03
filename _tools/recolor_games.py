# Swap the navy fade baked into the bottom of each portrait tile for the site's dark wine-black.
import sys, glob, os
from PIL import Image
src, dst = sys.argv[1], sys.argv[2]
N = (26, 41, 75)    # navy in the original art
T = (16, 6, 13)     # page background family
for f in sorted(glob.glob(os.path.join(src, '*.webp'))):
    im = Image.open(f).convert('RGB'); w, h = im.size; px = im.load()
    y0, y1 = int(h * .55), int(h * .78)
    for y in range(y0, h):
        t = min(1, (y - y0) / (y1 - y0)); ramp = t * t * (3 - 2 * t)
        for x in range(w):
            r, g, b = px[x, y]
            d = min(1, max(0, (b - r) / (N[2] - N[0])))
            k = ramp * d
            if k: px[x, y] = tuple(max(0, min(255, round(c + k * (tc - nc)))) for c, tc, nc in zip((r, g, b), T, N))
    im.save(os.path.join(dst, os.path.basename(f)), 'WEBP', quality=86)
    print(os.path.basename(f))
