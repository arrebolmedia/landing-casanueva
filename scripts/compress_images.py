from __future__ import annotations

from pathlib import Path
from urllib.parse import quote
from PIL import Image

static_root = Path('static')
images_root = static_root / 'images'

if not images_root.exists():
    raise SystemExit('static/images not found')

target_bytes = 500 * 1024

image_exts = {'.jpg', '.jpeg', '.png'}
image_files = [p for p in images_root.rglob('*') if p.is_file() and p.suffix.lower() in image_exts]

mappings: list[tuple[str, str]] = []

for path in image_files:
    with Image.open(path) as img:
        if img.mode in ('RGBA', 'P'):
            img = img.convert('RGB')

        dest = path.with_suffix('.webp')

        lo, hi = 30, 95
        best_q = None
        while lo <= hi:
            q = (lo + hi) // 2
            img.save(dest, format='WEBP', quality=q, method=6)
            size = dest.stat().st_size
            if size <= target_bytes:
                best_q = q
                hi = q - 1
            else:
                lo = q + 1

        if best_q is None:
            scale = 0.9
            w, h = img.size
            while True:
                new_w = max(320, int(w * scale))
                new_h = max(320, int(h * scale))
                resized = img.resize((new_w, new_h), Image.LANCZOS)
                resized.save(dest, format='WEBP', quality=30, method=6)
                if dest.stat().st_size <= target_bytes:
                    break
                if new_w <= 320 or new_h <= 320:
                    break
                scale *= 0.9

        old_rel = path.relative_to(static_root).as_posix()
        new_rel = dest.relative_to(static_root).as_posix()
        mappings.append((old_rel, new_rel))

    if path.exists():
        path.unlink()

# Also map existing WebP files back to possible legacy extensions
for webp_path in images_root.rglob('*.webp'):
    new_rel = webp_path.relative_to(static_root).as_posix()
    for legacy_ext in ('.jpg', '.jpeg', '.png'):
        old_rel = webp_path.with_suffix(legacy_ext).relative_to(static_root).as_posix()
        mappings.append((old_rel, new_rel))

text_exts = {'.html', '.css', '.js', '.json', '.txt', '.map', '.xml', '.webmanifest'}
text_files = [p for p in static_root.rglob('*') if p.is_file() and p.suffix.lower() in text_exts]

for tf in text_files:
    try:
        data = tf.read_text(encoding='utf-8', errors='ignore')
    except Exception:
        continue

    original = data
    for old_rel, new_rel in mappings:
        data = data.replace('/' + old_rel, '/' + new_rel)
        data = data.replace(old_rel, new_rel)
        encoded_old = quote('/' + old_rel, safe='')
        encoded_new = quote('/' + new_rel, safe='')
        data = data.replace(encoded_old, encoded_new)
        data = data.replace(encoded_old.lstrip('%2F'), encoded_new.lstrip('%2F'))

    if data != original:
        tf.write_text(data, encoding='utf-8')

remaining_refs = []
for tf in text_files:
    try:
        data = tf.read_text(encoding='utf-8', errors='ignore')
    except Exception:
        continue
    if any(ext in data for ext in ('.jpg', '.jpeg', '.png')):
        remaining_refs.append(tf.as_posix())

print(f'Converted {len(image_files)} images to webp')
print(f'Updated references in {len(text_files)} text files')
print('Files with remaining .jpg/.jpeg/.png references:', len(remaining_refs))
for p in remaining_refs[:25]:
    print(p)
