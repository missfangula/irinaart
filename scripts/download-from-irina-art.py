#!/usr/bin/env python3
"""
Download painting images from https://www.irinapapuc.com/art/
Uses the same parsing approach as the original one-off script (art page HTML with
o-neuron-hover-holder blocks, title + wp-content image URL).

Usage:
  # Download a single painting by title (first match) to a path:
  python3 scripts/download-from-irina-art.py "Native realm" -o ~/Documents/updated-images/native-realm2.jpg

  # List all paintings (titles and URLs):
  python3 scripts/download-from-irina-art.py --list

  # Download all paintings to a directory (filenames = slugified title + .jpg):
  python3 scripts/download-from-irina-art.py --all -o ~/Downloads/updated-images
"""
import re
import json
import argparse
import ssl
import urllib.request
import urllib.error
from pathlib import Path

ART_URL = "https://www.irinapapuc.com/art/"


def fetch_html(url: str) -> str:
    req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
    try:
        with urllib.request.urlopen(req, timeout=30) as resp:
            return resp.read().decode("utf-8", errors="replace")
    except urllib.error.URLError as e:
        if "CERTIFICATE_VERIFY_FAILED" in str(e) or "SSL" in str(e):
            ctx = ssl.create_default_context()
            ctx.check_hostname = False
            ctx.verify_mode = ssl.CERT_NONE
            with urllib.request.urlopen(req, timeout=30, context=ctx) as resp:
                return resp.read().decode("utf-8", errors="replace")
        raise


def extract_paintings(html: str) -> list[dict]:
    blocks = html.split('o-neuron-hover-holder"')
    paintings = []
    for block in blocks[1:]:
        img_match = re.search(
            r'data-src=["\']([^"\']*wp-content/uploads[^"\']*)["\']', block
        )
        if not img_match:
            img_match = re.search(
                r'src=["\']([^"\']*wp-content/uploads[^"\']*)["\']', block
            )
        title_match = re.search(r"__title[^>]*>(.*?)</h4>", block, re.DOTALL)
        medium_match = re.search(
            r"__subtitle[^>]*><span>(.*?)</span>", block, re.DOTALL
        )
        if title_match:
            title = re.sub(r"<[^>]+>", "", title_match.group(1)).strip()
            title = title.replace("&#039;", "'").replace("&amp;", "&").replace("&quot;", '"')
            medium = (
                re.sub(r"<[^>]+>", "", medium_match.group(1)).strip()
                if medium_match
                else ""
            )
            medium = medium.replace("&#039;", "'").replace("&amp;", "&")
            img_url = img_match.group(1) if img_match else ""
            if img_url and not img_url.startswith("http"):
                img_url = "https://www.irinapapuc.com" + img_url
            if title and img_url:
                paintings.append({"title": title, "medium": medium, "url": img_url})
    return paintings


def slugify(text: str, max_len: int = 55) -> str:
    text = text.lower().strip()
    text = re.sub(r"[^\w\s-]", "", text)
    text = re.sub(r"[\s_]+", "-", text)
    text = re.sub(r"-+", "-", text)
    return text[:max_len].rstrip("-")


def _urlopen(req, timeout=60):
    try:
        return urllib.request.urlopen(req, timeout=timeout)
    except urllib.error.URLError as e:
        if "CERTIFICATE_VERIFY_FAILED" in str(e) or "SSL" in str(e):
            ctx = ssl.create_default_context()
            ctx.check_hostname = False
            ctx.verify_mode = ssl.CERT_NONE
            return urllib.request.urlopen(req, timeout=timeout, context=ctx)
        raise


def download_image(url: str, dest: Path) -> None:
    dest.parent.mkdir(parents=True, exist_ok=True)
    req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
    with _urlopen(req, timeout=60) as resp:
        dest.write_bytes(resp.read())


def main() -> None:
    ap = argparse.ArgumentParser(description="Download paintings from irinapapuc.com/art")
    ap.add_argument("title", nargs="?", help="Painting title (partial match); first match is used")
    ap.add_argument("-o", "--output", help="Output path for single download (file path)")
    ap.add_argument("-m", "--medium", help="Filter by medium (e.g. 'Oil on canvas') when title matches multiple")
    ap.add_argument("--list", action="store_true", help="List all painting titles and URLs")
    ap.add_argument("--all", action="store_true", help="Download all paintings to --output directory")
    ap.add_argument("--json", action="store_true", help="With --list, output JSON only")
    args = ap.parse_args()

    print("Fetching art page...")
    html = fetch_html(ART_URL)
    paintings = extract_paintings(html)
    print(f"Found {len(paintings)} paintings.")

    if args.list:
        if args.json:
            print(json.dumps(paintings, indent=2))
        else:
            for i, p in enumerate(paintings):
                print(f"{i+1:3d}. {p['title'][:55]:55s} | {p['url']}")
        return

    if args.all:
        out_dir = Path(args.output or Path.home() / "Downloads" / "updated-images").expanduser()
        out_dir.mkdir(parents=True, exist_ok=True)
        for p in paintings:
            fn = slugify(p["title"]) + ".jpg"
            path = out_dir / fn
            if path.exists():
                print(f"Skip (exists): {p['title'][:50]}")
                continue
            try:
                download_image(p["url"], path)
                print(f"Downloaded: {p['title'][:50]} -> {path.name}")
            except Exception as e:
                print(f"Failed {p['title'][:40]}: {e}")
        return

    if not args.title:
        ap.print_help()
        return

    # Single download by title (optionally filter by medium)
    title_lower = args.title.lower()
    matches = [p for p in paintings if title_lower in p["title"].lower()]
    if args.medium:
        medium_lower = args.medium.lower()
        by_medium = [p for p in matches if medium_lower in p["medium"].lower()]
        if by_medium:
            matches = by_medium
    if not matches:
        print(f'No painting matching "{args.title}"' + (f' with medium "{args.medium}"' if args.medium else '') + '. Use --list to see titles.')
        return
    if len(matches) > 1:
        print(f"Multiple matches; using first: {matches[0]['title']} ({matches[0]['medium']})")
    p = matches[0]
    dest = Path(args.output or (slugify(p["title"]) + ".jpg")).expanduser()
    dest.parent.mkdir(parents=True, exist_ok=True)
    print(f"Downloading: {p['title']} -> {dest}")
    download_image(p["url"], dest)
    print(f"Saved to {dest}")


if __name__ == "__main__":
    main()
