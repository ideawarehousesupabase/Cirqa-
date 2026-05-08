import sys
from PIL import Image, ImageDraw

def fix_hole(filename):
    print(f"Fixing hole in {filename}")
    img = Image.open(filename).convert("RGBA")
    
    # We will do a flood fill from the exact center of the image.
    # Since the image is 1024x1024 and the jewelry is centered, the hole is at (512, 512).
    # We use a threshold of 20 to remove near-white pixels.
    ImageDraw.floodfill(img, (512, 512), (0, 0, 0, 0), thresh=30)
    
    img.save(filename)
    print(f"Saved {filename}")

if __name__ == "__main__":
    fix_hole("src/assets/product-gold-choker.png")
    fix_hole("src/assets/product-link-chain.png")
