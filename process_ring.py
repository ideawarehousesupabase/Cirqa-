import sys
import io
from PIL import Image, ImageDraw
from rembg import remove, new_session

def process_ring(in_path, out_path):
    print(f"Processing {in_path} with isnet-general-use...")
    session = new_session("isnet-general-use")
    with open(in_path, 'rb') as i:
        input_data = i.read()
    
    # isnet-general-use
    output_data = remove(input_data, session=session, post_process_mask=True)
    img = Image.open(io.BytesIO(output_data)).convert("RGBA")
    
    bbox = img.getbbox()
    if bbox:
        img = img.crop(bbox)
        
    max_size = 800
    ratio = max_size / max(img.width, img.height)
    new_size = (int(img.width * ratio), int(img.height * ratio))
    img = img.resize(new_size, Image.Resampling.LANCZOS)
    
    canvas = Image.new("RGBA", (1024, 1024), (255, 255, 255, 0))
    paste_x = (1024 - img.width) // 2
    paste_y = (1024 - img.height) // 2
    canvas.paste(img, (paste_x, paste_y), img)
    
    # The hole in the signet ring is in the upper half. 
    # Let's check pixel (512, 350). If it is white/transparent, we can floodfill.
    # To avoid erasing metal, we only floodfill if the pixel is bright.
    r, g, b, a = canvas.getpixel((512, 350))
    print(f"Pixel at (512, 350): {r}, {g}, {b}, {a}")
    if r > 200 and g > 200 and b > 200:
        print("Floodfilling hole at (512, 350)...")
        ImageDraw.floodfill(canvas, (512, 350), (0, 0, 0, 0), thresh=40)
    else:
        print("Pixel is not bright white, skipping floodfill to be safe.")
        
    canvas.save(out_path, format="PNG")
    print(f"Saved to {out_path}")

if __name__ == "__main__":
    process_ring("src/assets/new/WhatsApp Image 2026-05-07 at 18.51.23.jpeg", "src/assets/product-signet-ring.png")
