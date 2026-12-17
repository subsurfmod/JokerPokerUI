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
print("Skill structure, local links, tokens, typeface identity/credits, wired SVG assets and no-source guard passed.")
