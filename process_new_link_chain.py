import sys
import io
import shutil
from rembg import remove
from PIL import Image, ImageDraw

def process_new_link_chain(in_path, out_path):
    print(f"Processing {in_path}...")
    with open(in_path, 'rb') as i:
        input_data = i.read()
    
    # Remove background
    output_data = remove(input_data)
    img = Image.open(io.BytesIO(output_data)).convert("RGBA")
    
    # Crop to bounding box
    bbox = img.getbbox()
    if bbox:
        img = img.crop(bbox)
        
    # Scale to max 800px
    max_size = 800
    ratio = max_size / max(img.width, img.height)
    new_size = (int(img.width * ratio), int(img.height * ratio))
    img = img.resize(new_size, Image.Resampling.LANCZOS)
    
    # Create 1024x1024 transparent canvas
    canvas = Image.new("RGBA", (1024, 1024), (255, 255, 255, 0))
    paste_x = (1024 - img.width) // 2
    paste_y = (1024 - img.height) // 2
    canvas.paste(img, (paste_x, paste_y), img)
    
    # Flood-fill the center hole (512, 512) to make it hollow
    print("Hollowing out center...")
    ImageDraw.floodfill(canvas, (512, 512), (0, 0, 0, 0), thresh=30)
    
    # Save the final transparent PNG
    canvas.save(out_path, format="PNG")
    print(f"Saved final image to {out_path}")

if __name__ == "__main__":
    in_file = r"C:\Users\SIDDHI\.gemini\antigravity\brain\d6fe5535-2202-4038-b1de-40719277f8e9\media__1778189908035.png"
    out_file = r"src/assets/product-link-chain.png"
    process_new_link_chain(in_file, out_file)
