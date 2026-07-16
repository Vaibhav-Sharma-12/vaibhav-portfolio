import sys
from PIL import Image, ImageEnhance

def enhance_logo(input_path, output_path):
    try:
        img = Image.open(input_path).convert("RGBA")
        
        # 1. Upscale for better resolution
        new_size = (img.width * 2, img.height * 2)
        img = img.resize(new_size, Image.Resampling.LANCZOS)
        
        # 2. Sharpen
        sharpness = ImageEnhance.Sharpness(img)
        img = sharpness.enhance(2.0)
        
        # 3. Enhance Contrast
        contrast = ImageEnhance.Contrast(img)
        img = contrast.enhance(1.2)
        
        # 4. Enhance Color saturation slightly
        color = ImageEnhance.Color(img)
        img = color.enhance(1.1)
        
        img.save(output_path, "PNG")
        print(f"Successfully enhanced {input_path} -> {output_path}")
    except Exception as e:
        print(f"Error enhancing {input_path}: {e}")

if __name__ == "__main__":
    enhance_logo("e:/AntIgravity Workspace/assets/fot_logo.png", "e:/AntIgravity Workspace/assets/fot_logo_enhanced.png")
    enhance_logo("e:/AntIgravity Workspace/assets/kv_logo.png", "e:/AntIgravity Workspace/assets/kv_logo_enhanced.png")
    enhance_logo("e:/AntIgravity Workspace/assets/satluj_logo.png", "e:/AntIgravity Workspace/assets/satluj_logo_enhanced.png")
