# 去除 GPT 生成圖片中「畫上去的假透明棋盤格」背景
# 作法：取四角樣本找出棋盤格的兩種底色 -> 標記相近色像素 ->
#       只保留與圖片邊框相連的區域當作背景（避免誤刪樂器內部淺色）->
#       輸出 RGBA，邊緣做輕微羽化
import sys
import numpy as np
from PIL import Image, ImageFilter
from scipy import ndimage

TOL = 30  # 色彩容差


def find_checker_colors(rgb):
    """從邊框一圈像素中找出出現最多的兩種顏色（棋盤格兩色）"""
    border = np.concatenate([
        rgb[0:8].reshape(-1, 3), rgb[-8:].reshape(-1, 3),
        rgb[:, 0:8].reshape(-1, 3), rgb[:, -8:].reshape(-1, 3),
    ])
    # 量化到 8 級減少雜訊，再取最常見兩色的實際平均值
    q = (border // 8).astype(np.int32)
    keys = q[:, 0] * 10000 + q[:, 1] * 100 + q[:, 2]
    uniq, counts = np.unique(keys, return_counts=True)
    top = uniq[np.argsort(counts)[::-1][:2]]
    colors = []
    for k in top:
        sel = border[keys == k]
        colors.append(sel.mean(axis=0))
    if len(colors) == 1:
        colors.append(colors[0])
    return colors


def process(src, dst):
    img = Image.open(src).convert("RGB")
    rgb = np.asarray(img, dtype=np.float32)
    c1, c2 = find_checker_colors(rgb)
    near = (
        (np.abs(rgb - c1).max(axis=2) < TOL)
        | (np.abs(rgb - c2).max(axis=2) < TOL)
    )
    labels, _ = ndimage.label(near)
    border_labels = np.unique(np.concatenate([
        labels[0], labels[-1], labels[:, 0], labels[:, -1]
    ]))
    border_labels = border_labels[border_labels != 0]
    bg = np.isin(labels, border_labels)

    alpha = np.where(bg, 0, 255).astype(np.uint8)
    # 邊緣羽化：先縮 1px 去掉沾到棋盤色的毛邊，再輕微模糊
    a = Image.fromarray(alpha)
    a = a.filter(ImageFilter.MinFilter(3))
    a = a.filter(ImageFilter.GaussianBlur(0.8))
    out = img.convert("RGBA")
    out.putalpha(a)
    out.save(dst)
    pct = 100.0 * bg.mean()
    print(f"{src} -> {dst}  bg={pct:.1f}%  checker colors {c1.astype(int)} / {c2.astype(int)}")


if __name__ == "__main__":
    import os
    for name in sys.argv[1:]:
        process(name, os.path.join("spring-ensemble", "assets", os.path.basename(name)))
