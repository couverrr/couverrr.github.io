#!/usr/bin/env python3
"""Download website image URLs into Android drawable-nodpi."""
import concurrent.futures, json, pathlib, urllib.request, time
root = pathlib.Path(__file__).resolve().parent
target = root / "app/src/main/res/drawable-nodpi"
target.mkdir(parents=True, exist_ok=True)
entries = {}
for manifest in sorted((root / "images").glob("*.json")):
    for entry in json.loads(manifest.read_text(encoding="utf-8")):
        entries.setdefault(entry["name"], entry)
def download(entry):
    path = target / (entry["name"] + ".png")
    if path.exists() and path.read_bytes()[:8] == b"\x89PNG\r\n\x1a\n":
        return None
    for url in (entry["url"], entry.get("fallback")):
        if not url: continue
        for attempt in range(2):
            try:
                request = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
                with urllib.request.urlopen(request, timeout=25) as response:
                    data = response.read()
                if not data.startswith(b"\x89PNG\r\n\x1a\n"):
                    raise ValueError("Not a PNG")
                path.write_bytes(data)
                return None
            except Exception:
                time.sleep(1)
    return entry["name"]
with concurrent.futures.ThreadPoolExecutor(max_workers=6) as pool:
    missing = [v for v in pool.map(download, entries.values()) if v]
(root / "missing-images.json").write_text(json.dumps(missing, indent=2), encoding="utf-8")
print(f"Downloaded/cached: {len(entries)-len(missing)}/{len(entries)}; missing: {len(missing)}")
