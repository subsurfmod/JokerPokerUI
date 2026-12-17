from pathlib import Path
import hashlib
import json
import re
import xml.etree.ElementTree as ET

root = Path(__file__).resolve().parents[1]
skill = root / "skills" / "joker-poker-ui"
header = (skill / "SKILL.md").read_text().split("---", 2)[1]
name = re.search(r"^name: (.+)$", header, re.M)[1]
description = re.search(r"^description: (.+)$", header, re.M)[1]
assert name == skill.name and re.fullmatch(r"[a-z0-9]+(?:-[a-z0-9]+)*", name)
assert 1 <= len(name) <= 64 and 1 <= len(description) <= 1024
assert not any(p.suffix.lower() in {".lua", ".luac", ".love", ".jkr", ".fs", ".zip"} for p in root.rglob("*") if p.is_file() and ".git" not in p.parts)
for md in root.rglob("*.md"):
    if ".git" in md.parts:
        continue
    for ref in re.findall(r"\]\(([^\s)]+)\)", md.read_text()):
        if not ref.startswith(("https://", "http://", "#", "mailto:")):
            assert (md.parent / ref.split("#")[0]).exists(), (md, ref)
readme = (root / "README.md").read_text()
gallery = readme.split("## Example gallery", 1)[1].split("## Install", 1)[0]
embedded = set(re.findall(r'(?:src="|!\[[^\]]+\]\()([^"\s)]+\.png)', gallery))
assert len(embedded) >= 5, "README needs five distinct visible screenshots"
for screenshot in embedded:
    assert (root / screenshot).is_file(), f"Missing gallery screenshot: {screenshot}"
for html in (skill / "assets").rglob("index.html"):
    for ref in re.findall(r'(?:src|href)="([^"\s]+)"', html.read_text()):
        if not ref.startswith(("https://", "http://", "#", "data:", "mailto:")):
            path = ref.split("#", 1)[0].split("?", 1)[0]
            assert (html.parent / path).exists(), (html, ref)
assert not any(re.search(r"box-shadow\s*:[^{};]*\binset\b", css.read_text())
               for css in (skill / "assets").rglob("*.css")), "No inset shadow in demo surfaces"
font = skill / "assets/fonts/m6x11plus.ttf"
assert hashlib.sha256(font.read_bytes()).hexdigest() == "2e4bdf8191d37ce626ef18287b541e982292b2377fff56e40f3a729992127728"
tokens = json.loads((skill / "assets/tokens.json").read_text())
assert all(re.fullmatch(r"#[0-9A-Fa-f]{6}(?:[0-9A-Fa-f]{2})?", c) for c in tokens["palette"].values())
assert tokens["geometry"]["selectLiftRatio"] == .2
assert "Daniel Linssen" in (font.parent / "NOTICE.md").read_text()
assert "Daniel Linssen" in (skill / "assets/reference/index.html").read_text()
reference = skill / "assets/reference"
wired = (reference / "index.html").read_text() + (reference / "app.mjs").read_text()
icons = sorted((reference / "art").glob("*.svg"))
assert len(icons) >= 10
for icon in icons:
    assert icon.name in wired, f"Orphan art: {icon.name}"
    svg = ET.parse(icon).getroot()
    assert svg.tag.endswith("}svg") and len(svg.get("viewBox", "").split()) == 4
    assert not any(e.tag.split("}")[-1] in {"script", "foreignObject"} or any(k.lower().startswith("on") for k in e.attrib) for e in svg.iter())
# Evidence PNGs must retain the renderer's color resolution.
# PNG's first chunk is IHDR: offsets 24/25 are bit depth and color type.
preview_paths = sorted((root / "docs").rglob("*.png"))
assert len(preview_paths) >= 5, "Missing documentation previews"
for png in preview_paths:
    with png.open("rb") as src:
        header = src.read(26)
    assert header[:8] == b"\x89PNG\r\n\x1a\n" and header[12:16] == b"IHDR", png
    assert header[24] in (8, 16) and header[25] in (2, 6), f"Use truecolor RGB/RGBA PNG, not indexed PNG: {png}"
print(f"Skill structure, assets, and {len(preview_paths)} truecolor previews passed.")
