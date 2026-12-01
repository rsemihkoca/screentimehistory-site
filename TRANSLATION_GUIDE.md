# Translation guide

The question pages live in `content/<lang>/<slug>.md`. English (`content/en/`) is the source. Every other
language is a translation of an English page with the **same file name**: the slug is a concept id shared by
all languages, never translated. `scripts/build_pages.py` turns them into `/<lang>/<slug>/` and links the
languages to each other (hreflang) automatically.

Languages (folder = URL prefix): ar cs de de-ch es fil fr hi id it ja ko ms nl pl pt-br ro ru sv th tr uk vi zh-hans zh-hant

## What is left to do

```
python3 scripts/translate_todo.py --summary      # counts per language
python3 scripts/translate_todo.py --lang de      # one language: lang, slug, missing|stale
python3 scripts/translate_todo.py --json         # for handing out batches
```

"stale" means the English page has a newer `updated:` date than the translation: re-check it against the
English and update the facts, then copy the English `updated:` date.

## Per language, once: `content/<lang>/_ui.json`

Copy `content/en/_ui.json` and translate the values (keys stay English). It holds the breadcrumb, the FAQ hub
title/intro/description, theme headings, "Related questions", "Other languages" and the short app box text.
The app name "Screen Time History" stays in English everywhere.

## Per page: `content/<lang>/<slug>.md`

1. Copy `content/en/<slug>.md` and translate it. Keep the Markdown structure (headings, numbered steps, lists,
   tables, code blocks) so the HowTo and FAQ structured data still work.
2. Front matter:
   - `title`, `description`, `question`: **localize to how people actually search in that language**, not a
     literal translation. Example: German users search "Bildschirmzeit älter als 4 Wochen anzeigen", not
     "Wie weit geht Bildschirmzeit zurück". Description 120-160 characters, containing the answer.
   - `updated`: same date as the English page you translated from.
   - `related`, `schema`, `faq`: copy unchanged.
3. Links: keep body links exactly as in English (`[text](/slug/)`). The build points them at your
   language's page when it exists, otherwise at the English page. Translate only the link text.
4. Code blocks (`sqlite3` queries, file paths) stay as they are; you may translate comments around them.

## Quality rules

- **Native, natural phrasing.** Write as a native speaker would explain it to a friend who asked the question.
  No calques, no machine-translation tone, no word-for-word sentence structure. Rephrase freely.
- **Apple's official localized UI names.** Every menu, button and setting must be the exact string Apple
  shows in that language (iOS 27 first, iOS 26 and earlier in brackets, as in the English pages; macOS 14 to 27).
  Use `/home/agent/rc/scth-growth/data/apple_terms.csv`: one row per language with columns `screen_time`,
  `share_across_devices`, `settings_ios`, `system_settings_macos`, `app_limits`, `pickups`, `downtime`,
  `source_url` and `note` (the note gives the iOS 27 names: Screen Time Schedule and Time Allowances, which
  replace Downtime and App Limits). If a term is missing there, check Apple's localized support page for that language
  (support.apple.com/<locale>/guide/iphone/... and .../mac-help/...) and add it to your notes; never guess a
  menu name. Bold menu names exactly like the English page does. Examples of terms to look up:
  Screen Time, Daily Average (iOS 27), See All App & Website Activity (iOS 26 and earlier), Screen Time
  Schedule, Time Allowances, Manage Screen Time, Share Across Devices,
  App & Website Activity, Turn Off App & Website Activity, Pickups, First Used after Pickup, Most Used,
  Notifications, Device pop-up menu, All Devices, System Settings, Privacy & Security, Full Disk Access,
  Week, Day.
- **Facts identical to English.** Same limits (about four weeks; deleted days can't be recovered; the app keeps
  everything from install on; Full Disk Access; iPhone data via Share Across Devices; macOS 14 or later),
  same steps, same hedges ("about", "on recent versions"). Do not add claims, statistics, prices or examples
  that are not in the English page. If the English seems wrong, report it instead of fixing it only in your
  language.
- Units, dates and numbers in local format (e.g. "3 Std. 12 Min." / "3 h 12 min"), but keep the same values.
- Region variants: `de-ch` uses Swiss German orthography (ss instead of ß) and Swiss wording where it differs;
  `pt-br` Brazilian Portuguese; `zh-hans` Simplified (Mainland) and `zh-hant` Traditional (Taiwan/Hong Kong
  Apple terms, prefer Taiwan). `ar` is rendered right-to-left automatically.
- Never mention prices, the developer's name or GitHub.

## Check before handing back

```
python3 scripts/build_pages.py --check   # parses and renders every page, writes nothing
python3 scripts/build_pages.py           # full build
python3 scripts/check_site.py            # one <h1>, canonical, hreflang, JSON-LD, links, sitemaps
```
