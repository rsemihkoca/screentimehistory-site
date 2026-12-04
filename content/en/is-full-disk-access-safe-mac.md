---
title: Is it safe to give an app Full Disk Access on a Mac?
description: Full Disk Access lets a Mac app read protected data like Mail, Messages and Screen Time. When it's reasonable to grant, how to check an app first, and how to revoke it.
question: Is it safe to give an app Full Disk Access on a Mac?
updated: 2026-12-04
related: screen-time-history-privacy-local, screen-time-database-biome, export-screen-time-data-mac, knowledgec-db-screen-time, screen-time-privacy-who-can-see
faq: true
---
**It's safe for an app you trust that has a clear reason to need it, and risky for anything else.** Full Disk Access lets an app read files macOS normally protects, such as Mail, Messages, Safari history and Screen Time data. So the real question isn't the permission itself but the app: who made it, why it needs that access, and what it does with what it reads.

## What Full Disk Access actually allows

macOS protects some folders and databases even from apps you've installed. An app with Full Disk Access can read them, including:

- Mail and Messages data,
- Safari history and other browser data,
- the system databases where Screen Time is recorded,
- Time Machine backup settings and some other system files.

It does **not** give an app administrator rights, let it change system settings, or let it bypass your login password. It's about reading protected data, which is exactly why it deserves care.

## When it's normal for an app to ask

Some kinds of apps can't do their job without it, because macOS offers no narrower permission:

- **Backup and sync tools**, which need to copy everything.
- **Security and antivirus apps**, which need to scan everything.
- **Screen Time readers**, because Screen Time data sits in protected system databases and there's no Screen Time permission for apps on the Mac (see [where Screen Time is stored](/screen-time-database-biome/)).
- **Terminal**, if you query those databases yourself with `sqlite3`.

A note-taking app, a game or a simple utility asking for Full Disk Access is a red flag.

## How to check an app before you grant it

1. **Does the reason make sense?** The app should say plainly why it needs it. "To read your Screen Time" is a specific reason; a vague one isn't.
2. **Is it notarized?** Apps from outside the App Store should be notarized by Apple, meaning Apple scanned them for known malware. macOS warns you when an app isn't.
3. **Does it send your data anywhere?** Look for an account requirement, analytics, or a server that receives your data. An app that keeps everything on your Mac is lower risk than one that uploads it.
4. **Where did you download it?** Use the developer's own site or the App Store, not a mirror.

## How to grant or revoke it

1. Open **Apple menu > System Settings > Privacy & Security > Full Disk Access**.
2. Turn the switch on for the app, or click **+** to add it. You'll need your Mac password.
3. To revoke, turn the switch off or select the app and click **−**. The change applies right away; some apps need to be quit and reopened.

It's worth opening this list now and then and switching off apps you no longer use.

## Common questions

### Can an app with Full Disk Access see my passwords?

Not your Keychain passwords. Those are encrypted and protected separately. It can read other protected files, such as messages and browser history, which is why you should only grant it to apps you trust.

### Why can't a Screen Time app use a smaller permission?

macOS has no permission for Screen Time data alone. On iPhone, apps get limited access through Apple's Screen Time API, but it doesn't expose your history. On the Mac, reading the Screen Time databases requires Full Disk Access.

### Does turning it off delete anything?

No. It only stops the app reading protected data from then on. Nothing the app already saved, and nothing in Apple's Screen Time, is deleted.

## Where Screen Time History fits

[Screen Time History](/) is a Mac app that needs Full Disk Access for one reason: to read the Screen Time data macOS already records, so it can keep it past Apple's four weeks. It's notarized by Apple, has no account and no analytics, and backs your history up only to your own iCloud. Details on what it reads and where the data goes: [Is Screen Time History private?](/screen-time-history-privacy-local/)
