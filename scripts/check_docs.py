"""Validate agent rule files, AGENTS.md length, and STE-style prose.

Note: Checks 9 to 11 (sentence length, paragraph length, and banned modal
words) are heuristics applied to markdown prose outside code blocks, tables,
headings, and YAML frontmatter.
"""

from __future__ import annotations

import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
RULES_DIR = ROOT / ".agents" / "rules"
AGENTS_FILE = ROOT / "AGENTS.md"

VALID_TRIGGERS = {"always_on", "model_decision", "glob", "manual"}
VALID_KEYS = {"trigger", "description", "globs"}
BANNED_MODALS = re.compile(r"\b(should|could|would|may|might)\b", re.IGNORECASE)
INLINE_CODE = re.compile(r"`[^`]*`")
MD_LINK = re.compile(r"\[([^\]]+)\]\([^)]+\)")


def check_rules_dir(errors: list[str]) -> None:
    """Validate frontmatter and directory structure under .agents/rules/."""
    if not RULES_DIR.is_dir():
        errors.append("Missing .agents/rules/ directory.")
        return

    for entry in sorted(RULES_DIR.rglob("*")):
        if entry.is_dir():
            errors.append(f"Sub-folder not allowed in .agents/rules/: {entry.relative_to(ROOT)}")
            continue
        if entry.parent != RULES_DIR:
            errors.append(f"Rule file in sub-folder not allowed: {entry.relative_to(ROOT)}")
            continue
        if entry.suffix == ".md":
            validate_rule_file(entry, errors)


def validate_rule_file(path: Path, errors: list[str]) -> None:
    """Check strict frontmatter rules for one .agents/rules/*.md file."""
    rel = path.relative_to(ROOT)
    lines = path.read_text(encoding="utf-8").splitlines()
    if len(lines) > 80:
        errors.append(f"{rel}: exceeds 80 lines ({len(lines)} lines).")

    if not lines or lines[0].strip() != "---":
        errors.append(f"{rel}: line 1 must be '---'.")
        return

    end_idx = None
    for idx in range(1, len(lines)):
        if lines[idx].strip() == "---":
            end_idx = idx
            break
    if end_idx is None:
        errors.append(f"{rel}: missing closing '---' in frontmatter.")
        return

    fm_lines = lines[1:end_idx]
    parsed: dict[str, str] = {}
    for i, raw in enumerate(fm_lines):
        stripped = raw.strip()
        if not stripped:
            continue
        if stripped.startswith("- "):
            errors.append(f"{rel}: YAML list item '- ' not allowed in frontmatter.")
            continue
        if ":" not in raw:
            errors.append(f"{rel}: invalid frontmatter line '{raw}'.")
            continue

        key, val = raw.split(":", 1)
        key = key.strip()
        val = val.strip()

        if key not in VALID_KEYS:
            errors.append(f"{rel}: unknown frontmatter key '{key}'.")
            continue
        if key in parsed:
            errors.append(f"{rel}: duplicate frontmatter key '{key}'.")
            continue

        if key in {"description", "globs"}:
            next_line = fm_lines[i + 1].strip() if i + 1 < len(fm_lines) else ""
            if next_line.startswith("- "):
                errors.append(f"{rel}: '{key}' must not use a YAML list on the next line.")
            if not val or val.startswith("["):
                errors.append(f"{rel}: '{key}' must be a non-empty quoted string.")
            elif not (val.startswith('"') and val.endswith('"') and len(val) >= 2):
                errors.append(f"{rel}: '{key}' must be wrapped in double quotes on one line.")
            elif '"' in val[1:-1]:
                errors.append(f"{rel}: '{key}' must not contain inner double quotes.")

        parsed[key] = val

    trigger = parsed.get("trigger")
    if trigger not in VALID_TRIGGERS:
        errors.append(f"{rel}: 'trigger' must be one of {sorted(VALID_TRIGGERS)}.")
    if trigger == "glob" and "globs" not in parsed:
        errors.append(f"{rel}: 'glob' trigger requires 'globs'.")
    if trigger == "model_decision" and "description" not in parsed:
        errors.append(f"{rel}: 'model_decision' trigger requires 'description'.")


def check_agents_md(errors: list[str]) -> None:
    """Verify AGENTS.md exists and has 60 lines or fewer."""
    if not AGENTS_FILE.is_file():
        errors.append("Missing AGENTS.md.")
        return
    lines = AGENTS_FILE.read_text(encoding="utf-8").splitlines()
    if len(lines) > 60:
        errors.append(f"AGENTS.md exceeds 60 lines ({len(lines)} lines).")


def strip_non_prose(text: str) -> list[str]:
    """Return prose paragraphs with frontmatter, code blocks, headings, and tables removed."""
    lines = text.splitlines()
    if lines and lines[0].strip() == "---":
        for idx in range(1, len(lines)):
            if lines[idx].strip() == "---":
                lines = lines[idx + 1 :]
                break

    paragraphs: list[str] = []
    current: list[str] = []
    in_code = False

    for line in lines:
        s = line.strip()
        if s.startswith("```"):
            in_code = not in_code
            if current:
                paragraphs.append(" ".join(current))
                current = []
            continue
        if in_code:
            continue
        if not s or s.startswith("#") or s.startswith("|"):
            if current:
                paragraphs.append(" ".join(current))
                current = []
            continue
        if re.match(r"^([-*]|\d+\.)\s+", s):
            if current:
                paragraphs.append(" ".join(current))
                current = []
            item = re.sub(r"^([-*]|\d+\.)\s+(\[[ xX]\]\s+)?", "", s)
            paragraphs.append(item)
            continue
        current.append(s)

    if current:
        paragraphs.append(" ".join(current))
    return paragraphs


def split_sentences(paragraph: str) -> list[str]:
    """Split a paragraph into sentences for heuristic checks."""
    cleaned = MD_LINK.sub(r"\1", paragraph)
    cleaned = INLINE_CODE.sub("CODE", cleaned)
    parts = re.split(r"(?<=[.!?])\s+", cleaned.strip())
    return [p for p in parts if p]


def check_markdown_prose(errors: list[str], warnings: list[str]) -> None:
    """Run STE-style prose heuristics on all markdown files in the repository."""
    skip_dirs = {".git", "node_modules", "dist", "build"}
    for md_file in sorted(ROOT.rglob("*.md")):
        if any(part in skip_dirs for part in md_file.parts):
            continue
        rel = md_file.relative_to(ROOT)
        text = md_file.read_text(encoding="utf-8")
        paragraphs = strip_non_prose(text)

        for para in paragraphs:
            sentences = split_sentences(para)
            if len(sentences) > 6:
                errors.append(f"{rel}: paragraph has {len(sentences)} sentences (max 6).")
            for sent in sentences:
                if BANNED_MODALS.search(sent):
                    errors.append(f"{rel}: banned modal word in sentence: '{sent}'")
                words = [w for w in re.split(r"\s+", sent) if w]
                if len(words) > 25:
                    errors.append(f"{rel}: sentence has {len(words)} words (max 25): '{sent}'")
                elif len(words) > 20:
                    warnings.append(
                        f"{rel}: sentence has {len(words)} words (over 20-word procedural limit): '{sent}'"
                    )


def main() -> int:
    """Run all documentation checks and return exit code 0 on pass, 1 on failure."""
    errors: list[str] = []
    warnings: list[str] = []

    check_rules_dir(errors)
    check_agents_md(errors)
    check_markdown_prose(errors, warnings)

    for warn in warnings:
        print(f"WARN: {warn}")
    for err in errors:
        print(f"FAIL: {err}")

    if errors:
        print(f"\nDocs check failed with {len(errors)} error(s) and {len(warnings)} warning(s).")
        return 1

    print(f"Docs check passed with 0 errors and {len(warnings)} warning(s).")
    return 0


if __name__ == "__main__":
    sys.exit(main())
