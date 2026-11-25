"""
Hook MkDocs: membuat konten hasil export GitBook tampil benar di Material.

Sumber .md TIDAK diubah (tetap kompatibel dengan sinkronisasi GitBook).
Konversi dilakukan saat build:
  1. {% hint style="..." %} ... {% endhint %}  ->  admonition Material
  2. Link ke folder (mis. `methods/`)          ->  link ke README.md/index.md folder tsb
  3. Link ke README.md root yang tidak ada     ->  index.md
"""
import os
import re

HINT_RE = re.compile(
    r'^([ \t]*)\{%\s*hint\s+style="(\w+)"\s*%\}[ \t]*\n(.*?)\n[ \t]*\{%\s*endhint\s*%\}[ \t]*$',
    re.DOTALL | re.MULTILINE,
)

# style GitBook -> (tipe admonition, judul)
HINT_MAP = {
    "info": ("info", "Catatan"),
    "success": ("tip", "Tips"),
    "warning": ("warning", "Perhatian"),
    "danger": ("danger", "Penting"),
}

LINK_RE = re.compile(r"\]\(([^)\s]+)\)")


def _hint(match):
    indent, style, body = match.group(1), match.group(2), match.group(3)
    kind, title = HINT_MAP.get(style, ("note", "Catatan"))
    lines = [f'{indent}!!! {kind} "{title}"']
    for line in body.strip("\n").split("\n"):
        lines.append(f"{indent}    {line}" if line.strip() else "")
    return "\n".join(lines)


def on_page_markdown(markdown, page, config, files, **kwargs):
    md = markdown.replace("\r\n", "\n")
    md = HINT_RE.sub(_hint, md)

    docs_dir = config["docs_dir"]
    page_dir = os.path.dirname(page.file.src_uri)

    def fix_link(m):
        target = m.group(1)
        if re.match(r"^[a-z][a-z0-9+.-]*:", target) or target.startswith("#"):
            return m.group(0)
        path, sep, frag = target.partition("#")
        suffix = sep + frag

        # 2. link ke folder
        if path.endswith("/") or path in (".", ".."):
            folder = os.path.normpath(os.path.join(page_dir, path))
            for name in ("README.md", "index.md"):
                cand = os.path.join(folder, name)
                if os.path.isfile(os.path.join(docs_dir, cand)):
                    rel = os.path.relpath(cand, page_dir or ".").replace(os.sep, "/")
                    return f"]({rel}{suffix})"
            return m.group(0)

        # 3. README.md root yang tidak ada -> index.md
        if path.endswith("README.md"):
            resolved = os.path.normpath(os.path.join(page_dir, path))
            if not os.path.isfile(os.path.join(docs_dir, resolved)):
                alt = os.path.join(os.path.dirname(resolved), "index.md")
                if os.path.isfile(os.path.join(docs_dir, alt)):
                    rel = os.path.relpath(alt, page_dir or ".").replace(os.sep, "/")
                    return f"]({rel}{suffix})"
        return m.group(0)

    return LINK_RE.sub(fix_link, md)
