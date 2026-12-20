#!/usr/bin/env python3
"""Comment-preserving, dependency-free site minifier.

HTML rules are deliberately conservative: comments and preformatted text survive
exactly, prose is collapsed to single spaces, and whitespace-only text nodes are
removed only when neither neighbouring tag is inline. JS/CSS minification removes
indentation and unnecessary whitespace without rewriting syntax or discarding comments.
"""

from __future__ import annotations

import gzip
import json
import re
import sys
from pathlib import Path

INLINE = {
    "a", "abbr", "b", "bdi", "bdo", "br", "button", "cite", "code", "data",
    "datalist", "del", "dfn", "em", "i", "img", "ins", "kbd", "label", "map",
    "mark", "meter", "noscript", "object", "option", "output", "picture",
    "progress", "q", "ruby", "s", "samp", "script", "select", "small", "span",
    "strong", "sub", "sup", "template", "time", "u", "var", "wbr",
}
PRESERVE = {"pre", "textarea", "script", "style"}
TOKEN = re.compile(
    r"(?P<comment><!--.*?-->)"
    r"|(?P<doctype><!doctype[^>]*>)"
    r"|(?P<script><script\b[^>]*>.*?</script\s*>)"
    r"|(?P<style><style\b[^>]*>.*?</style\s*>)"
    r"|(?P<pre><pre\b[^>]*>.*?</pre\s*>)"
    r"|(?P<textarea><textarea\b[^>]*>.*?</textarea\s*>)"
    r"|(?P<tag></?[a-zA-Z][^>]*>)"
    r"|(?P<text>[^<]+)",
    re.S | re.I,
)
TAG_NAME = re.compile(r"^</?\s*([a-zA-Z][^\s/>]*)")
CSS_COMMENT = re.compile(r"/\*.*?\*/", re.S)
JS_STRING_OR_COMMENT = re.compile(
    r"('(?:\\.|[^'\\])*'|\"(?:\\.|[^\"\\])*\"|`(?:\\.|[^`\\])*`|//[^\n]*|/\*.*?\*/)",
    re.S,
)


def tag_name(tag: str) -> str:
    match = TAG_NAME.match(tag)
    return match.group(1).lower() if match else ""


def minify_css(css: str) -> str:
    comments = []

    def keep(match: re.Match) -> str:
        comments.append(match.group())
        return f"\x00CSS{len(comments) - 1}\x00"

    css = CSS_COMMENT.sub(keep, css)
    css = re.sub(r"\s+", " ", css)
    css = re.sub(r"\s*([{}:;,>])\s*", r"\1", css)
    css = re.sub(r";}", "}", css)
    for idx, comment in enumerate(comments):
        css = css.replace(f"\x00CSS{idx}\x00", comment)
    return css.strip()


def minify_style_attr(value: str) -> str:
    return minify_css(value)


def minify_js(js: str) -> str:
    lines = [line.strip() for line in js.splitlines()]
    return "\n".join(line for line in lines if line)


def _split_tag(tag: str) -> tuple[str, str, str]:
    open_end = tag.index(">") + 1
    close = tag.rindex("<")
    return tag[:open_end], tag[open_end:close], tag[close:]


def minify_script(tag: str) -> str:
    open_tag, body, close_tag = _split_tag(tag)
    attrs = open_tag.lower()
    if "application/ld+json" in attrs:
        body = json.dumps(json.loads(body.strip()), ensure_ascii=False, separators=(",", ":"))
    elif "type=" not in attrs or "javascript" in attrs or "module" in attrs:
        body = minify_js(body)
    return open_tag + body + close_tag


def minify_style(tag: str) -> str:
    open_tag, body, close_tag = _split_tag(tag)
    return open_tag + minify_css(body) + close_tag


def minify_tag(tag: str) -> str:
    tag = re.sub(r"\s+", " ", tag.strip())
    tag = re.sub(r"\s*/>$", "/>", tag)
    return re.sub(
        r'(\sstyle\s*=\s*")([^"]*)(")',
        lambda match: match.group(1) + minify_style_attr(match.group(2)) + match.group(3),
        tag,
        flags=re.I,
    )


def minify_html(html_text: str) -> str:
    tokens = list(TOKEN.finditer(html_text))
    pieces: list[str] = []
    prev_tag = ""
    for idx, token in enumerate(tokens):
        kind = token.lastgroup or ""
        value = token.group()

        if kind in ("comment", "doctype"):
            pieces.append(value.lower() if kind == "doctype" else value)
            continue
        if kind in ("script", "style", "pre", "textarea"):
            if kind == "script":
                pieces.append(minify_script(value))
            elif kind == "style":
                pieces.append(minify_style(value))
            else:
                pieces.append(value)
            prev_tag = kind
            continue
        if kind == "tag":
            pieces.append(minify_tag(value))
            prev_tag = tag_name(value)
            continue

        text = re.sub(r"\s+", " ", value)
        next_tag = ""
        for later in tokens[idx + 1:]:
            later_kind = later.lastgroup or ""
            if later_kind == "tag":
                next_tag = tag_name(later.group())
                break
            if later_kind in PRESERVE:
                next_tag = later_kind
                break

        if not text.strip():
            if prev_tag in INLINE or next_tag in INLINE:
                pieces.append(" ")
            continue

        if prev_tag not in INLINE:
            text = text.lstrip(" ")
        if next_tag not in INLINE:
            text = text.rstrip(" ")
        pieces.append(text)
    return "".join(pieces)


def minify_path(path: Path) -> tuple[str, str]:
    suffix = path.suffix.lower()
    text = path.read_text(encoding="utf-8")
    if suffix == ".html":
        output = minify_html(text)
    elif suffix == ".js":
        output = minify_js(text)
    elif suffix == ".css":
        output = minify_css(text)
    else:
        return "skip", text
    return ("write" if output != text else "same"), output


def iter_files(root: Path):
    for path in sorted(root.rglob("*")):
        if not path.is_file():
            continue
        parts = set(path.relative_to(root).parts)
        if parts & {".git", "scripts", "resumes", "notes-src"}:
            continue
        if path.suffix.lower() in (".html", ".js", ".css"):
            yield path


def main(argv: list[str]) -> int:
    root = Path(argv[1]).resolve() if len(argv) > 1 else Path.cwd()
    if not root.is_dir():
        raise SystemExit(f"Not a directory: {root}")

    changed = same = skipped = 0
    raw_before = raw_after = gz_before = gz_after = 0
    for path in iter_files(root):
        before = path.read_bytes()
        action, output = minify_path(path)
        after = output.encode("utf-8")
        raw_before += len(before)
        raw_after += len(after)
        gz_before += len(gzip.compress(before, 9))
        gz_after += len(gzip.compress(after, 9))
        if action == "write":
            path.write_bytes(after)
            changed += 1
        elif action == "same":
            same += 1
        else:
            skipped += 1

    index = root / "index.html"
    index_note = ""
    if index.exists():
        raw = index.read_bytes()
        index_note = f" | index gzip: {len(gzip.compress(raw, 9)):,} B"
    print(
        f"Minified {root}: {changed} changed, {same} unchanged, {skipped} skipped | "
        f"raw {raw_before:,} → {raw_after:,} | gzip {gz_before:,} → {gz_after:,}{index_note}"
    )
    return 0


if __name__ == "__main__":
    raise SystemExit(main(sys.argv))
