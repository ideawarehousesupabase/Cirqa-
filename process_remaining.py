import sys
import io
from PIL import Image
from rembg import remove, new_session

def process_with_isnet(in_path, out_path):
    print(f"Processing {in_path} with isnet-general-use...")
    session = new_session("isnet-general-use")
    with open(in_path, 'rb') as i:
        input_data = i.read()
    
    # post_process_mask=True helps clean up edges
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
    
    canvas.save(out_path, format="PNG")
    print(f"Saved to {out_path}")

if __name__ == "__main__":
    process_with_isnet(r"src\assets\new\WhatsApp Image 2026-05-07 at 19.16.17.jpeg", r"src\assets\product-diamond-signet.png")
    process_with_isnet(r"src\assets\new\WhatsApp Image 2026-05-07 at 19.24.11.jpeg", r"src\assets\product-knuckle-ring.png")
    process_with_isnet(r"src\assets\new\WhatsApp Image 2026-05-07 at 18.51.24.jpeg", r"src\assets\product-rain-earrings.png")
    process_with_isnet(r"src\assets\new\WhatsApp Image 2026-05-07 at 19.15.32.jpeg", r"src\assets\product-initials-pendant.png")
