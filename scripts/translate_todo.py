#!/usr/bin/env python3
"""List the translation work left: (lang, slug) pairs that are missing or out of date.

A translation is "stale" when its English original has a newer `updated:` date.
Also reports languages without content/<lang>/_ui.json.

  python3 scripts/translate_todo.py              # table: lang  slug  status
  python3 scripts/translate_todo.py --lang de    # one language
  python3 scripts/translate_todo.py --json       # machine-readable, for handing out batches
  python3 scripts/translate_todo.py --summary    # counts per language
Python 3 stdlib only.
"""
import json
import os
import re
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from build_pages import CONTENT, LANG  # noqa: E402


def updated(path):
    with open(path, encoding="utf-8") as f:
        m = re.search(r"^updated:\s*(\S+)", f.read(4000), re.M)
    return m.group(1) if m else ""


def main():
    args = sys.argv[1:]
    only = args[args.index("--lang") + 1] if "--lang" in args else None
    en_dir = os.path.join(CONTENT, "en")
    en = {n[:-3]: updated(os.path.join(en_dir, n)) for n in sorted(os.listdir(en_dir))
          if n.endswith(".md") and not n.startswith("_")}
    todo, ui_missing = [], []
    for lang in LANG:
        if lang == "en" or (only and lang != only):
            continue
        d = os.path.join(CONTENT, lang)
        if not os.path.exists(os.path.join(d, "_ui.json")):
            ui_missing.append(lang)
        for slug, en_date in en.items():
            p = os.path.join(d, slug + ".md")
            if not os.path.exists(p):
                todo.append({"lang": lang, "slug": slug, "status": "missing", "source": "content/en/%s.md" % slug})
            elif updated(p) < en_date:
                todo.append({"lang": lang, "slug": slug, "status": "stale", "source": "content/en/%s.md" % slug})
    if "--json" in args:
        print(json.dumps({"todo": todo, "ui_missing": ui_missing}, indent=1))
    elif "--summary" in args:
        per = {}
        for t in todo:
            per.setdefault(t["lang"], [0, 0])[t["status"] == "stale"] += 1
        for lang in LANG:
            if lang in per or lang in ui_missing:
                m, s = per.get(lang, [0, 0])
                print("%-8s missing %3d  stale %3d%s" % (lang, m, s, "  (no _ui.json)" if lang in ui_missing else ""))
        print("total: %d pages to translate or update, %d _ui.json missing" % (len(todo), len(ui_missing)))
    else:
        for t in todo:
            print("%s\t%s\t%s" % (t["lang"], t["slug"], t["status"]))
        for lang in ui_missing:
            print("%s\t_ui.json\tmissing" % lang)


if __name__ == "__main__":
    main()
