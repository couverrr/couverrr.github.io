#!/usr/bin/env python3
"""Check XML resource consistency and Kotlin R references."""
import pathlib, re, xml.etree.ElementTree as ET
root = pathlib.Path(__file__).resolve().parent / "app/src/main"
def resources(directory):
    found = set()
    for path in directory.glob("*.xml"):
        for node in ET.parse(path).getroot():
            key = ("array" if node.tag == "string-array" else node.tag, node.attrib["name"])
            if key in found:
                raise ValueError(f"Duplicate: {key}")
            found.add(key)
    return found
ru = resources(root / "res/values")
en = resources(root / "res/values-en")
assert {r for r in ru if r[0] != "color"} == en, "Locale resource mismatch"
refs = set()
for path in root.glob("java/**/*.kt"):
    refs.update(re.findall(r"R\.(string|array)\.([a-z0-9_]+)", path.read_text(encoding="utf-8")))
assert refs <= ru, f"Missing references: {refs - ru}"
print(f"OK: {len(ru)} default resources, {len(en)} EN resources, {len(refs)} Kotlin resource references")
