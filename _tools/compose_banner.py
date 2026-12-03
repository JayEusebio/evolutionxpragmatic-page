# Compose the tall phone banner: enhanced art in the middle, corrected PAGCOR lockup pasted in,
# and the generated empty-stage plate continuing the curtains above and the floor below.
from PIL import Image, ImageDraw, ImageFilter
e = Image.open('enh1.png').convert('RGB'); W, H = e.size          # 1520 x 2688
fix = Image.open('fix.png').convert('RGB')
plate = Image.open('plate.png').convert('RGB')

# 1) corrected responsible-gaming lockup, feathered in
box = (int(W * .33), int(H * .925), int(W * .69), int(H * .997))
m = Image.new('L', (W, H), 0); ImageDraw.Draw(m).rectangle(box, fill=255); m = m.filter(ImageFilter.GaussianBlur(14))
e = Image.composite(fix, e, m)

# 2) taller canvas (about 1:2.05, the space a phone gives the banner below the top bar)
T = 3120; top = 216; bot = T - H - top
canvas = Image.new('RGB', (W, T))
pl = plate.resize((W, int(plate.height * W / plate.width)))
canvas.paste(pl.crop((0, 0, W, top + 300)), (0, 0))                        # curtains + spotlights above
canvas.paste(pl.crop((0, pl.height - bot - 300, W, pl.height)), (0, T - bot - 300))  # floor + chips below

# the art fades into the plate over a soft band at its top and bottom edges
a = Image.new('L', (W, H), 255); d = ImageDraw.Draw(a)
FT, FB = 220, 36   # long soft fade at the top; a short one at the bottom so the PAGCOR lockup stays fully opaque
for y in range(FT):
    d.line([(0, y), (W, y)], fill=int(255 * (y / FT) ** 1.4))
for y in range(FB):
    d.line([(0, H - 1 - y), (W, H - 1 - y)], fill=int(255 * y / FB))
canvas.paste(e, (0, top), a)
canvas.save('banner-tall.png')
canvas.resize((800, int(T * 800 / W)), Image.LANCZOS).save('../../site/assets/banner-rebate.webp', 'WEBP', quality=88)
canvas.resize((360, int(T * 360 / W))).save('tall_s.png')
print(canvas.size)
