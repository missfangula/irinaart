#!/usr/bin/env python3
"""
Sync gallery from Series-update.csv (or Series.xlsx) and Downloads/updated-images.
- CSV is the source of truth: only paintings listed there appear, in CSV order per series.
- Underscores in image filenames become hyphens.
- Numbered images (e.g. critters_1, the_last_laugh_(1_3)) map to the matching title/occurrence.
"""
import csv
import openpyxl
import re
import os
import shutil
from pathlib import Path

CSV_PATH = Path.home() / "Downloads" / "Series-update.csv"
EXCEL_PATH = Path.home() / "Downloads" / "Series.xlsx"
UPDATED_IMAGES = Path.home() / "Downloads" / "updated-images"
PROJECT_PAINTINGS = Path(__file__).resolve().parent.parent / "public" / "paintings"
PROJECT_ROOT = Path(__file__).resolve().parent.parent
GALLERY_YAML = PROJECT_ROOT / "gallery.yaml"


def slugify(text):
    text = str(text).lower().strip()
    text = re.sub(r"[^\w\s-]", "", text)
    text = re.sub(r"[\s_]+", "-", text)
    text = re.sub(r"-+", "-", text)
    return text[:55].rstrip("-")


def norm_title(t):
    t = str(t).lower().strip()
    t = re.sub(r"\s+", " ", t)
    return t


def parse_image_filename(basename):
    """Convert filename to (base_slug, occurrence). e.g. critters_1.jpeg -> (critters, 1)."""
    name, ext = os.path.splitext(basename)
    name_lower = name.lower()
    occurrence = 1
    # the_last_laugh_(1_3) -> base=the-last-laugh, occ=1
    m = re.search(r"\((\d+)_\d+\)$", name_lower)
    if m:
        occurrence = int(m.group(1))
        name_lower = re.sub(r"_\d*\(\d+_\d+\)$", "", name_lower)
    else:
        m = re.search(r"_(\d+)$", name_lower)
        if m:
            occurrence = int(m.group(1))
            name_lower = name_lower[: m.start()]
    base_slug = name_lower.replace("_", "-")
    base_slug = re.sub(r"[^\w-]", "", base_slug)
    base_slug = re.sub(r"-+", "-", base_slug).strip("-")
    return base_slug, occurrence


def load_csv():
    """Load sections and paintings from Series-update.csv (source of truth). Order per series = row order in CSV."""
    with open(CSV_PATH, newline="", encoding="utf-8") as f:
        reader = csv.reader(f)
        header = next(reader)
    sections = []
    for col, raw_title in enumerate(header):
        title = str(raw_title).strip().strip('"')
        if not title:
            break
        sections.append({"title": title, "slug": slugify(title), "paintings": []})
    with open(CSV_PATH, newline="", encoding="utf-8") as f:
        reader = csv.reader(f)
        next(reader)
        for row in reader:
            for i, sec in enumerate(sections):
                if i >= len(row):
                    break
                cell = row[i].strip().strip('"') if i < len(row) else ""
                if not cell or cell.upper() in ("TBD", "UNPUBLISHED"):
                    continue
                sec["paintings"].append(cell)
    return sections


def load_excel():
    wb = openpyxl.load_workbook(EXCEL_PATH, read_only=True)
    ws = wb.active
    rows = list(ws.iter_rows(values_only=True))
    wb.close()
    sections = []
    for col in range(20):
        if col >= len(rows[2]) or not rows[2][col]:
            break
        title = str(rows[2][col]).strip()
        sections.append({"title": title, "slug": slugify(title), "paintings": []})
    for i, sec in enumerate(sections):
        for row in rows[3:]:
            if i >= len(row):
                break
            cell = row[i]
            if cell is None or not str(cell).strip():
                break
            t = str(cell).strip()
            if t.upper() in ("TBD", "UNPUBLISHED"):
                continue
            sec["paintings"].append(t)
    return sections


def build_excel_entries(sections):
    """List of (section_slug, display_title, occurrence_1based)."""
    entries = []
    for sec in sections:
        title_count = {}
        for display_title in sec["paintings"]:
            key = norm_title(display_title)
            title_count[key] = title_count.get(key, 0) + 1
            occ = title_count[key]
            entries.append((sec["slug"], display_title, occ))
    return entries


def index_updated_images():
    """Map (base_slug, occurrence) -> path to source file."""
    index = {}
    for f in UPDATED_IMAGES.iterdir():
        if not f.is_file():
            continue
        if f.suffix.lower() not in (".jpg", ".jpeg", ".png"):
            continue
        base_slug, occ = parse_image_filename(f.name)
        if base_slug:
            index[(base_slug, occ)] = f
    return index


def title_to_slug(display_title):
    """Display title -> slug for filename (no occurrence)."""
    return slugify(display_title)


# Excel display title (normalized) -> (file_base_slug, occurrence_override or None = use section occurrence)
TITLE_TO_FILE = {
    "conferinta": ("the-conference", 1),
    "serpent & mirror": ("the-serpent-and-the-mirror", 1),
    "light and shadow (remain it to \"surfacing\")": ("light-and-shadow", 1),
    "precarious": ("precarius", 1),
    "the heart-piper": ("heart-piper", 1),
    "mother & child": ("mother-and-child", 1),
    "night watch": ("the-night-watch", 1),
    "the inexpressible (change it to \"oblivion\")": ("oblivion", 1),
    "force (rename it to \"power\")": ("power", 1),  # if we have power.jpg
    "critters (the one with the psychedelic cats)": ("critters", None),
    "self-portrait (the one where i have black, red, and white striped shirt)": (
        "self-portrait",
        None,
    ),
    "ring the bells, the war is over": ("ring-the-bells-the-war-is-over", 1),
    "the passage (pasajul)": ("the-passage-pasajul", 1),
    "the passage": ("the-passage-pasajul", 1),
    "can a bird sing only the song it knows?": ("can-a-bird-sing-only-the-song-it-knows", 1),
    "night mares": ("night-mares", 1),  # if file exists
    "prisons we choose to live inside": ("prisons-we-choose-to-live-inside", 1),
    "from the root comes the cure (the one with 4 women)": (
        "from-the-root-comes-the-cure",
        1,
    ),
    "from the root comes the cure (the one with flowers)": (
        "from-the-root-comes-the-cure",
        2,
    ),
    "pilgrims ii (the abstract one)": ("pilgrims", 2),
    "pilgrims 1": ("pilgrims", 1),
    "meditations 1": ("meditations", 1),
    "meditations 2": ("meditations", 2),
    "meditations 3": ("meditations", 3),
    "the last laugh 1": ("the-last-laugh", 1),
    "the last laugh 2": ("the-last-laugh", 2),
    "the last laugh 3": ("the-last-laugh", 3),
    "self-portrait 1": ("self-portrait", 1),
    "self-portrait 2": ("self-portrait", 2),
    "the inexpressible": ("the-inexpressible", 1),
}

# Display title override for config (Excel says "rename to X" / "change it to X")
TITLE_DISPLAY_OVERRIDE = {
    "the inexpressible (change it to \"oblivion\")": "Oblivion",
    "force (rename it to \"power\")": "Power",
}


def main():
    sections = load_csv() if CSV_PATH.exists() else load_excel()
    excel_entries = build_excel_entries(sections)
    image_index = index_updated_images()

    # Load medium from existing gallery.yaml or generated ts
    title_to_medium = {}
    for path in (GALLERY_YAML, PROJECT_ROOT / "src" / "config" / "gallery.generated.ts"):
        if path.exists():
            content = path.read_text()
            break
    else:
        content = ""
    if content:
        for m in re.finditer(
            r'title: "((?:[^"\\]|\\.)*)"[^}]*medium: "([^"]*)"', content
        ):
            t = m.group(1).replace("\\'", "'")
            title_to_medium[norm_title(t)] = m.group(2)
    default_medium = "Acrylic on canvas"

    # Track which updated-images (base_slug, occ) were used as source (for report)
    used_from_updated = set()

    # Build config entries per section: list of {title, medium, src}
    config_sections = []
    for sec in sections:
        sec_entries = []
        title_count = {}
        for display_title in sec["paintings"]:
            key = norm_title(display_title)
            title_count[key] = title_count.get(key, 0) + 1
            occ = title_count[key]
            # Resolve file base_slug and occurrence (use mapping if Excel title differs from filename)
            if key in TITLE_TO_FILE:
                mapped_slug, mapped_occ = TITLE_TO_FILE[key]
                base_slug = mapped_slug
                lookup_occ = occ if mapped_occ is None else mapped_occ
            else:
                base_slug = title_to_slug(display_title)
                lookup_occ = occ
            # Unique filename when we have multiple (e.g. Meditations 1/2/3 -> meditations.jpg, meditations-2.jpg, meditations-3.jpg)
            file_slug = f"{base_slug}-{lookup_occ}" if lookup_occ > 1 else base_slug
            filename = file_slug + ".jpg"
            src_path = f"/paintings/{sec['slug']}/{filename}"

            # Find source image: first try updated-images, then existing project folder
            source = image_index.get((base_slug, lookup_occ)) or image_index.get(
                (base_slug, 1)
            )
            if source:
                # Record which updated-images file we used (may be (base_slug, 1) fallback)
                for k, v in image_index.items():
                    if v == source:
                        used_from_updated.add(k)
                        break
                dest = PROJECT_PAINTINGS / sec["slug"] / filename
                dest.parent.mkdir(parents=True, exist_ok=True)
                shutil.copy2(source, dest)
                medium = title_to_medium.get(key, default_medium)
                title_display = TITLE_DISPLAY_OVERRIDE.get(key, display_title)
                sec_entries.append(
                    {"title": title_display, "medium": medium, "src": src_path}
                )
            else:
                # Fallback: use image already in project folder if it exists
                section_dir = PROJECT_PAINTINGS / sec["slug"]
                existing = section_dir / filename
                if not existing.exists():
                    existing = section_dir / (file_slug + ".jpeg")
                if not existing.exists():
                    # Try match by slug prefix (e.g. long titles truncated to 55 chars)
                    for f in section_dir.iterdir():
                        if not f.is_file() or f.suffix.lower() not in (".jpg", ".jpeg", ".png"):
                            continue
                        stem = f.stem.lower().replace("_", "-")
                        if stem == file_slug or stem.startswith(file_slug + "-") or file_slug.startswith(stem):
                            existing = f
                            filename = f.name
                            src_path = f"/paintings/{sec['slug']}/{filename}"
                            break
                if existing.exists():
                    medium = title_to_medium.get(key, default_medium)
                    title_display = TITLE_DISPLAY_OVERRIDE.get(key, display_title)
                    sec_entries.append(
                        {"title": title_display, "medium": medium, "src": src_path}
                    )
                else:
                    print(f"  [MISSING] {sec['title']}: {display_title}")
        config_sections.append(
            {"title": sec["title"], "slug": sec["slug"], "paintings": sec_entries}
        )

    # Read existing gallery.yaml for artistName, description, secondaryNav (or use defaults)
    import re as _re
    artist_name = "Irina Papuc"
    description = "Romanian-American self-taught artist whose works explore themes of alienation, freedom, magic, inner worlds, the construction of the self, and the liberation of the self."
    if GALLERY_YAML.exists():
        yaml_content = GALLERY_YAML.read_text()
        am = _re.search(r'^artistName:\s*["\']?(.+?)["\']?\s*$', yaml_content, _re.MULTILINE)
        dm = _re.search(r'^description:\s*["\'](.+?)["\']\s*$', yaml_content, _re.MULTILINE | _re.DOTALL)
        if am:
            artist_name = am.group(1).strip('"')
        if dm:
            description = dm.group(1).strip('"')

    # Write gallery.yaml (file, title, medium per painting; path from src = /paintings/slug/filename)
    lines = [
        "# Gallery config: edit this file or run sync script, then: npm run build:config",
        "artistName: " + repr(artist_name),
        "description: " + repr(description),
        "",
        "secondaryNav:",
        "  - { title: Prints, href: /prints }",
        "  - { title: Bio, href: /bio }",
        "  - { title: CV, href: /cv }",
        "",
        "sections:",
    ]
    for sec in config_sections:
        lines.append("  - slug: " + repr(sec["slug"]))
        lines.append("    title: " + repr(sec["title"]))
        lines.append("    paintings:")
        for p in sec["paintings"]:
            # src is /paintings/slug/filename -> file is filename
            filename = p["src"].split("/")[-1]
            lines.append("      - file: " + repr(filename))
            lines.append("        title: " + repr(p["title"]))
            lines.append("        medium: " + repr(p["medium"]))
    GALLERY_YAML.write_text("\n".join(lines))
    print("Wrote", GALLERY_YAML)
    total = sum(len(s["paintings"]) for s in config_sections)
    print(f"Total paintings: {total}")

    # Report: updated-images files that were never used (no Excel title matched)
    all_indexed = set(image_index.keys())
    unused = sorted(all_indexed - used_from_updated, key=lambda x: (x[0], x[1]))
    if unused:
        print(f"\nUpdated-images not used ({len(unused)} files — add these titles to Excel to include them):")
        for base_slug, occ in unused:
            f = image_index.get((base_slug, occ))
            name = f.name if f else f"{base_slug}_{occ}"
            print(f"  {name}  -> add title like \"{base_slug.replace('-', ' ').title()}\" (occurrence {occ}) to the right section")


if __name__ == "__main__":
    main()
