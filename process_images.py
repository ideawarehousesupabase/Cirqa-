import os
import glob
from rembg import remove
from PIL import Image

def process_images():
    assets_dir = "src/assets"
    files = glob.glob(os.path.join(assets_dir, "product-*.jpg"))
    
    for file_path in files:
        print(f"Processing {file_path}...")
        # Load image
        with open(file_path, 'rb') as i:
            input_data = i.read()
        
        # Remove background (returns transparent PNG data)
        output_data = remove(input_data)
        
        # Open in PIL to crop and scale
        import io
        img = Image.open(io.BytesIO(output_data)).convert("RGBA")
        
        # Find bounding box of non-transparent pixels
        bbox = img.getbbox()
        if bbox:
            img = img.crop(bbox)
        
        # Scale so longest side is 800px
        max_size = 800
        ratio = max_size / max(img.width, img.height)
        new_size = (int(img.width * ratio), int(img.height * ratio))
        img = img.resize(new_size, Image.Resampling.LANCZOS)
        
        # Create final 1024x1024 transparent canvas
        canvas = Image.new("RGBA", (1024, 1024), (255, 255, 255, 0))
        
        # Calculate paste position for center
        paste_x = (1024 - img.width) // 2
        paste_y = (1024 - img.height) // 2
        
        # Paste using the image itself as mask to keep transparency
        canvas.paste(img, (paste_x, paste_y), img)
        
        # Save as PNG
        out_path = file_path.replace(".jpg", ".png")
        canvas.save(out_path, format="PNG")
        print(f"Saved {out_path}")

if __name__ == "__main__":
    process_images()
