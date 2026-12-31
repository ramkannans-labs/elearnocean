#!/usr/bin/env python3
"""
Migrate legacy PDFs from the existing elearn folder into the eLearnOcean platform.

Usage:
    python migrate-legacy-pdfs.py <legacy-root> <backend-uploads-root> [--dry-run]

Example:
    python migrate-legacy-pdfs.py \
        "/c/Users/ramkannan_s/Documents/git_repos/elearn/xampp/htdocs/elearnocean" \
        "/c/Users/ramkannan_s/Documents/git_repos/elearnocean/backend/uploads"

What it does:
    1. Walks the legacy folder for every *.pdf.
    2. Classifies each PDF into a platform pillar (ebooks / syllabus / placements / schools)
       based on its path within the legacy tree.
    3. Copies the file into backend/uploads/<pillar>/<sanitized-file>.pdf.
    4. Writes backend/migrate-legacy-pdfs.sql with INSERT statements into the matching
       table (ebooks / syllabus / placements / schools), with is_approved=true so the
       migrated resources appear immediately for students.
    5. Prints a summary per pillar.

Title / subject / department are derived from the file name and its containing folder
names. Underscores/hyphens become spaces and words are title-cased.
"""

import os
import re
import sys
import shutil
import argparse
from datetime import datetime

# ---------- Configuration ----------

# Known department display names -> short codes used in seed data.
DEPARTMENT_MAP = {
    "computer science": "Computer Science",
    "cse": "Computer Science",
    "electronics & communication": "Electronics & Communication",
    "ece": "Electronics & Communication",
    "mechanical": "Mechanical",
    "me": "Mechanical",
    "civil": "Civil",
    "ce": "Civil",
    "ai & data science": "AI & Data Science",
    "ai": "AI & Data Science",
    "electrical": "Electrical",
    "ee": "Electrical",
    "information technology": "Information Technology",
    "it": "Information Technology",
    "school": "School",
}

PILLAR_TABLES = {
    "ebooks": "ebooks",
    "syllabus": "syllabus",
    "placements": "placements",
    "schools": "schools",
}

UPLOAD_BY = "legacy-migration"


# ---------- Helpers ----------

def clean_name(raw: str) -> str:
    """Turn a file/folder name into a human-readable title."""
    name = os.path.splitext(raw)[0]
    name = name.replace("_", " ").replace("-", " ")
    # collapse multiple spaces
    name = re.sub(r"\s+", " ", name).strip()
    # remove leading numeric prefixes like "01 - ", "1. "
    name = re.sub(r"^[\d\.\-\s]+", "", name).strip()
    if not name:
        name = raw
    return name.title()


def safe_filename(raw: str) -> str:
    """Make a filesystem-safe name, preserving original extension."""
    base, ext = os.path.splitext(raw)
    base = re.sub(r"[^A-Za-z0-9 ._\-]", "_", base).strip().replace(" ", "_")
    ext = ext.lower()
    if not base:
        base = "file"
    return f"{base}{ext}"


def detect_department(parts: list[str]) -> str:
    """Best-effort department detection from path parts."""
    for part in parts:
        key = part.lower().strip()
        if key in DEPARTMENT_MAP:
            return DEPARTMENT_MAP[key]
        # also match substring
        for k, v in DEPARTMENT_MAP.items():
            if k in key:
                return v
    return "Computer Science"


def classify_pillar(rel_parts: list[str]) -> str:
    """Classify a PDF into a pillar based on its relative path parts."""
    first = rel_parts[0].lower() if rel_parts else ""
    second = rel_parts[1].lower() if len(rel_parts) > 1 else ""

    if first == "gate" or second == "qs":
        return "syllabus"
    if first == "ebooks":
        return "ebooks"
    if first == "placement" or first == "placements":
        return "placements"
    if first == "school" or first == "schools":
        return "schools"
    if first == "departments":
        return "ebooks"
    if first == "syllabus":
        return "syllabus"
    return "ebooks"


def derive_subject(rel_parts: list[str], pillar: str) -> str:
    """Derive a subject name from the folder path."""
    # Skip the top-level pillar folder; look at the subject/sub-folder.
    start = 1
    candidates = [p for p in rel_parts[start:] if p.lower() not in ("notes", "upload", "uploads", "files")]
    if candidates:
        return clean_name(candidates[-1])
    return "General"


# ---------- Main ----------

def main() -> int:
    parser = argparse.ArgumentParser(description="Migrate legacy PDFs into eLearnOcean uploads + seed SQL.")
    parser.add_argument("legacy_root", help="Path to the legacy elearnocean folder")
    parser.add_argument("uploads_root", help="Path to backend/uploads (destination root)")
    parser.add_argument("--dry-run", action="store_true", help="Do not copy files or write SQL")
    args = parser.parse_args()

    legacy_root = args.legacy_root
    uploads_root = args.uploads_root
    dry_run = args.dry_run

    if not os.path.isdir(legacy_root):
        print(f"ERROR: legacy root not found: {legacy_root}", file=sys.stderr)
        return 1

    os.makedirs(uploads_root, exist_ok=True)

    # Collect all PDFs
    pdf_files = []
    for dirpath, _dirs, files in os.walk(legacy_root):
        for fname in files:
            if fname.lower().endswith(".pdf"):
                pdf_files.append(os.path.join(dirpath, fname))

    pdf_files.sort()
    print(f"Found {len(pdf_files)} PDF files under {legacy_root}")

    # Per-pillar tracking
    per_pillar: dict[str, list[dict]] = {p: [] for p in PILLAR_TABLES}
    skipped = []

    for src_path in pdf_files:
        rel_path = os.path.relpath(src_path, legacy_root)
        rel_parts = rel_path.replace("\\", "/").split("/")
        fname = rel_parts[-1]

        pillar = classify_pillar(rel_parts)
        table = PILLAR_TABLES[pillar]

        # Destination: backend/uploads/<pillar>/<safe-name>.pdf
        dest_name = safe_filename(fname)
        dest_dir = os.path.join(uploads_root, pillar)
        if not dry_run:
            os.makedirs(dest_dir, exist_ok=True)
        dest_path = os.path.join(dest_dir, dest_name)

        # Avoid collisions by appending a counter if needed
        counter = 1
        base_dest = dest_path
        while not dry_run and os.path.exists(dest_path):
            stem, ext = os.path.splitext(dest_name)
            dest_name = f"{stem}_{counter}{ext}"
            dest_path = os.path.join(dest_dir, dest_name)
            counter += 1

        if not dry_run:
            shutil.copy2(src_path, dest_path)

        file_size_mb = round(os.path.getsize(src_path) / (1024 * 1024), 2)
        file_path = f"/uploads/{pillar}/{dest_name}"
        title = clean_name(fname)
        department = detect_department(rel_parts)
        subject = derive_subject(rel_parts, pillar)
        description = f"Migrated from legacy folder: {rel_path}"

        record = {
            "title": title,
            "subject": subject,
            "department": department,
            "description": description,
            "file_path": file_path,
            "file_size_mb": file_size_mb,
        }
        per_pillar[pillar].append(record)
        print(f"  [{pillar}] {fname.encode('ascii', errors='replace').decode()} -> {file_path} ({file_size_mb} MB)")

    # Write SQL
    sql_path = os.path.join(os.path.dirname(uploads_root), "migrate-legacy-pdfs.sql")
    lines = [
        "-- ============================================================",
        "-- Legacy PDF migration seed data",
        f"-- Generated: {datetime.utcnow().isoformat()}Z",
        "-- Each migrated PDF is stored on disk under backend/uploads/<pillar>/",
        "-- and only the file path + metadata is inserted into the DB.",
        "-- is_approved = true so resources are visible to students immediately.",
        "-- ============================================================",
        "",
    ]

    total = 0
    for pillar in ("ebooks", "syllabus", "placements", "schools"):
        records = per_pillar[pillar]
        table = PILLAR_TABLES[pillar]
        if not records:
            continue
        lines.append(f"-- {pillar.upper()} ({len(records)} resources)")
        lines.append(f"INSERT INTO {table} (title, subject, department, description, file_path, file_type, file_size_mb, uploaded_by, is_approved, created_at) VALUES")
        value_rows = []
        for r in records:
            title = r["title"].replace("'", "''")
            subject = r["subject"].replace("'", "''")
            dept = r["department"].replace("'", "''")
            desc = r["description"].replace("'", "''")
            fpath = r["file_path"].replace("'", "''")
            row = (f"  ('{title}', '{subject}', '{dept}', '{desc}', '{fpath}', 'pdf', "
                   f"{r['file_size_mb']}, '{UPLOAD_BY}', true, now())")
            value_rows.append(row)
        lines.append(",\n".join(value_rows))
        lines.append(";")
        lines.append("")
        total += len(records)

    if not dry_run:
        with open(sql_path, "w", encoding="utf-8") as f:
            f.write("\n".join(lines) + "\n")
        print(f"\nWrote {total} INSERT statements to {sql_path}")
    else:
        print("\n[DRY RUN] No files copied, no SQL written.")

    print("\n=== Summary ===")
    for pillar in ("ebooks", "syllabus", "placements", "schools"):
        print(f"  {pillar:12s}: {len(per_pillar[pillar])} PDFs")
    print(f"  {'TOTAL':12s}: {total} PDFs")
    if skipped:
        print(f"  {'SKIPPED':12s}: {len(skipped)}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
