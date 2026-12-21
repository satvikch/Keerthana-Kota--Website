import sys
from PIL import Image

def remove_checkerboard(input_path, output_path):
    img = Image.open(input_path).convert("RGBA")
    data = img.getdata()
    new_data = []
    
    color1 = (239, 241, 242)
    color2 = (208, 213, 220)
    
    def color_dist(c1, c2):
        return sum((a - b) ** 2 for a, b in zip(c1[:3], c2[:3])) ** 0.5
        
    for item in data:
        if color_dist(item, color1) < 20 or color_dist(item, color2) < 20:
            new_data.append((255, 255, 255, 0))
        else:
            new_data.append(item)
            
    img.putdata(new_data)
    img.save(output_path, "PNG")

remove_checkerboard("public/doctor-avatar.png", "public/doctor-avatar-clean.png")
