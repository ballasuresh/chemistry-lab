from pathlib import Path
import fitz

TARGETS = {
    "sem1": (
        Path(r"C:\Users\user\Downloads\8_Physics_SEM-1_Textbook.pdf"),
        {
            "force": range(15, 45),
            "friction": range(53, 72),
            "sound": range(101, 125),
        },
    ),
    "sem2": (
        Path(r"C:\Users\user\Downloads\8_Physics_SEM-2_Textbook.pdf"),
        {
            "light": range(13, 35),
            "phenomena": range(70, 95),
            "stars": range(125, 155),
        },
    ),
}

out = Path("scripts/physics-chapter-excerpts.txt")
chunks = []
for label, (path, sections) in TARGETS.items():
    doc = fitz.open(path)
    chunks.append(f"\n===== {label} {path.name} =====\n")
    for name, pages in sections.items():
        chunks.append(f"\n--- {name} ---\n")
        for i in pages:
            if i < doc.page_count:
                text = doc[i].get_text("text")
                # keep denser English-ish lines
                lines = [ln.strip() for ln in text.splitlines() if ln.strip()]
                keep = []
                for ln in lines:
                    if any(c.isalpha() and ord(c) < 128 for c in ln) and len(ln) > 20:
                        keep.append(ln)
                if keep:
                    chunks.append(f"[p{i+1}]\n" + "\n".join(keep[:40]) + "\n")

out.write_text("\n".join(chunks), encoding="utf-8")
print("wrote", out, "chars", out.stat().st_size)
