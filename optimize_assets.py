import os
from PIL import Image

# Directory setup
workspace = "/Users/ahmedissamramadan/Downloads/_SCH1-450 _Solara Pearl & Chain Straw Hat"
assets_dir = os.path.join(workspace, "assets")
os.makedirs(assets_dir, exist_ok=True)

# List of images to optimize
images_to_optimize = {
    "Premium_editorial_still-life._The_hero_202606192156.jpeg": ("hero_desktop.webp", 1600),
    "Premium_editorial_still-life._Vertical_9_16_202606192156.jpeg": ("hero_mobile.webp", 1000),
    "Create_a_Pinterest-worthy_editorial_still-life_202606192156.jpeg": ("story_left.webp", 800),
    "Create_a_Pinterest-worthy_editorial_still-life_202606192157.jpeg": ("story_right.webp", 800),
    "CRITICAL_PRODUCT_PRESERVATION_RULES__Use_202606192138.jpeg": ("features_breakdown.webp", 1200),
    "Create_a_premium_editorial_still-life_202606192136.jpeg": ("config_base.webp", 800),
    "Create_a_premium_editorial_still-life_202606192139 (2).jpeg": ("config_option2.webp", 800),
    "Create_a_premium_editorial_still-life_202606192139 (3).jpeg": ("config_option3.webp", 800),
    "The_Ultimate_Synthesis__Create_a_202606192157.jpeg": ("social_grid1.webp", 600),
    "Create_a_premium_editorial_still-life_202606192155.jpeg": ("social_grid2.webp", 600),
    "Create_a_premium_editorial_still-life_202606192155 (1).jpeg": ("social_grid3.webp", 600),
    "Create_a_premium_editorial_still-life_202606192155 (2).jpeg": ("social_grid4.webp", 600),
    "Create_a_premium_editorial_still-life_202606192155 (3).jpeg": ("social_grid5.webp", 600)
}

print("Starting Image Optimization Process...")
total_saved = 0
total_original_size = 0
total_optimized_size = 0

for filename, (out_name, max_dim) in images_to_optimize.items():
    src_path = os.path.join(workspace, filename)
    dest_path = os.path.join(assets_dir, out_name)
    
    if not os.path.exists(src_path):
        print(f"Warning: File {filename} not found in workspace.")
        continue
        
    orig_size = os.path.getsize(src_path)
    total_original_size += orig_size
    
    try:
        with Image.open(src_path) as img:
            # Calculate new size maintaining aspect ratio
            w, h = img.size
            if w > max_dim or h > max_dim:
                if w > h:
                    new_w = max_dim
                    new_h = int(h * (max_dim / w))
                else:
                    new_h = max_dim
                    new_w = int(w * (max_dim / h))
                img = img.resize((new_w, new_h), Image.Resampling.LANCZOS)
            
            # Save as WebP with 80% quality
            img.save(dest_path, "WEBP", quality=80)
            
            opt_size = os.path.getsize(dest_path)
            total_optimized_size += opt_size
            
            reduction = (orig_size - opt_size) / orig_size * 100
            print(f"Optimized: {filename} -> assets/{out_name}")
            print(f"  Size: {orig_size/(1024*1024):.2f}MB -> {opt_size/1024:.1f}KB ({reduction:.1f}% reduction)")
    except Exception as e:
        print(f"Error optimizing {filename}: {e}")

saved_mb = (total_original_size - total_optimized_size) / (1024 * 1024)
print("\n=== OPTIMIZATION SUMMARY ===")
print(f"Total Original Size: {total_original_size / (1024*1024):.2f} MB")
print(f"Total Optimized Size: {total_optimized_size / (1024*1024):.2f} MB")
print(f"Total Saved Space: {saved_mb:.2f} MB")
print(f"Average Compression Ratio: {((total_original_size - total_optimized_size)/total_original_size)*100:.1f}%")
