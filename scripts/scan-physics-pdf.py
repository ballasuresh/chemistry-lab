import re
import sys
from pathlib import Path

import fitz


def dump_front(path: Path, pages: int = 20) -> None:
    doc = fitz.open(path)
    print("===", path.name, "pages", doc.page_count, "===")
    for i in range(min(pages, doc.page_count)):
        text = doc[i].get_text("text")
        print(f"\n## page {i + 1}")
        print(text[:2200])


def find_headings(path: Path) -> None:
    doc = fitz.open(path)
    print("\n=== headings", path.name, "===")
    pat = re.compile(
        r"(?im)^(?:unit|chapter|lesson|theme|\d+\.?\s+[A-Z][A-Za-z ].{3,60}|యూనిట్|అధ్యాయం).*$"
    )
    for i in range(doc.page_count):
        text = doc[i].get_text("text")
        for line in text.splitlines():
            s = line.strip()
            if not s or len(s) > 90:
                continue
            if pat.search(s) or re.match(r"^\d+\.\d+", s):
                if any(
                    k in s.lower()
                    for k in (
                        "force",
                        "pressure",
                        "friction",
                        "sound",
                        "light",
                        "electric",
                        "magnet",
                        "motion",
                        "speed",
                        "wave",
                        "heat",
                        "current",
                        "charge",
                        "lightning",
                        "reflection",
                        "refraction",
                        "natural",
                        "phenomena",
                        "work",
                        "energy",
                        "atmosphere",
                        "stars",
                        "solar",
                        "eye",
                        "vision",
                        "chemical",
                        "effects",
                    )
                ) or any(k in s for k in ("బలం", "పీడనం", "ఘర్షణ", "ధ్వని", "కాంతి", "విద్యుత్", "అయస్కాంత")):
                    print(f"p{i + 1}: {s}")


def main() -> None:
    for name in sys.argv[1:]:
        path = Path(name)
        dump_front(path, 18)
        find_headings(path)


if __name__ == "__main__":
    main()
