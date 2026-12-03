"""Remove o fundo branco da logo, deixando transparência onde era claro."""
import sys
from PIL import Image

src = sys.argv[1]
dst = sys.argv[2] if len(sys.argv) > 2 else src
# Limite: pixels com os 3 canais acima disso viram transparentes.
limiar = int(sys.argv[3]) if len(sys.argv) > 3 else 235

img = Image.open(src).convert("RGBA")
px = img.load()
w, h = img.size
for y in range(h):
    for x in range(w):
        r, g, b, a = px[x, y]
        if r >= limiar and g >= limiar and b >= limiar:
            px[x, y] = (r, g, b, 0)  # branco -> transparente
img.save(dst)
print(f"salvo {dst} ({w}x{h})")
