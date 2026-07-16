import sys
from PIL import Image

def crop_kv_logo(input_path, output_path):
    try:
        img = Image.open(input_path).convert("RGBA")
        width, height = img.size
        
        # The KV logo has a circular seal in the center. We want to crop to just that circle.
        # Assuming the circle is centered, let's find the bounding box.
        # We can just crop a percentage of the image since we know it has some margin.
        # Let's crop 10% from each side, which corresponds to scale(1.2).
        
        left = int(width * 0.12)
        top = int(height * 0.12)
        right = int(width * 0.88)
        bottom = int(height * 0.88)
        
        img_cropped = img.crop((left, top, right, bottom))
        
        # Make a circular mask to remove anything outside the crop
        mask = Image.new("L", img_cropped.size, 0)
        from PIL import ImageDraw
        draw = ImageDraw.Draw(mask)
        draw.ellipse((0, 0, img_cropped.size[0], img_cropped.size[1]), fill=255)
        
        # Apply mask
        img_cropped.putalpha(mask)
        
        img_cropped.save(output_path, "PNG")
        print(f"Successfully cropped {input_path} -> {output_path}")
    except Exception as e:
        print(f"Error cropping: {e}")

if __name__ == "__main__":
    crop_kv_logo("e:/AntIgravity Workspace/assets/kv_logo_enhanced.png", "e:/AntIgravity Workspace/assets/kv_logo_enhanced.png")
