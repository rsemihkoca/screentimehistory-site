---
title: Is Screen Time History private? Where your data stays
description: Screen Time History reads your Mac's Screen Time locally with Full Disk Access. No account, no analytics; your saved history is backed up only to your own iCloud.
question: Is Screen Time History private, and where is my data stored?
updated: 2026-12-02
related: is-full-disk-access-safe-mac, screen-time-privacy-who-can-see, screen-time-backup, screen-time-database-biome, screen-time-history-app-mac, knowledgec-db-screen-time
faq: true
---
**Your Screen Time stays on your Mac and in your own iCloud.** Screen Time History reads the Screen Time data macOS already records, on the Mac itself, and saves each day locally. There's no account to create and no analytics. The saved history is backed up to your own iCloud, not to a server run by the developer.

## What the app reads

macOS keeps Screen Time in protected system databases (see [where Screen Time is stored on a Mac](/screen-time-database-biome/)). The app reads from them:

- time per app and per day on your Mac,
- your iPhone's usage, when **Share Across Devices** is on and it has synced to the Mac,
- categories, pickups and the first app opened after a pickup.

It's the same kind of information you see in **System Settings > Screen Time > App & Website Activity**: how long, which app, when. Screen Time doesn't record what you type or the content of pages, and so the app doesn't have that either.

## Why it needs Full Disk Access

macOS only lets an app read those databases if you give it **Full Disk Access** in **System Settings > Privacy & Security > Full Disk Access**. There's no narrower permission for Screen Time data on a Mac.

Full Disk Access is a broad permission, so it's fair to be careful with it:

- Grant it only to apps you trust, and check that list from time to time.
- The app is notarized by Apple, which means Apple has scanned it for known malware before it can run normally on macOS.
- You can turn the permission off in the same pane at any time. The app then stops reading new Screen Time data.

## Where your history is stored

| What | Where |
|---|---|
| Today's raw Screen Time data | macOS system databases on your Mac (Apple's own, about four weeks) |
| Days the app has saved | On your Mac |
| Backup of the saved history | Your own iCloud, under your Apple Account |
| Account with the developer | None |
| Usage analytics | None |

Apple says Screen Time data synced between your own devices is end-to-end encrypted ([iCloud data security overview](https://support.apple.com/102651)). That covers Apple's sync of your iPhone usage to the Mac. The app's backup lives in your iCloud storage like other app data; more on how that works in [Screen Time History backup](/screen-time-backup/).

## What the app doesn't do

- It doesn't need or create an account, and it doesn't ask for your email.
- It doesn't send your usage to the developer or to an analytics service.
- It doesn't block or limit apps; it only reads and keeps history.
- It doesn't change Apple's Screen Time settings or delete Apple's data.

## Who else can see your saved history

The same people who can open your Mac user account: anyone who can log in as you can open the app, just as they could open Apple's Screen Time report. If others use your Mac, give them their own macOS user account. Screen Time is per user, and so is what the app saves. For Apple's side of the question (family organizers, Apple itself, other apps) see [who can see your Screen Time](/screen-time-privacy-who-can-see/).

## Common questions

### Does Screen Time History upload my Screen Time anywhere?

Only to your own iCloud, as a backup of the history it has saved. There's no developer server receiving your usage.

### Does the app connect to the internet at all?

It checks for new versions so it can update itself. Your Screen Time data isn't part of that.

### How do I stop it reading my Screen Time?

Turn off Full Disk Access for the app in **System Settings > Privacy & Security > Full Disk Access**, or quit and delete the app. Apple's own Screen Time data is unaffected either way; to clear that, see [delete Screen Time history](/delete-screen-time-history/).

## Where Screen Time History helps

If you'd like a longer Screen Time history but don't want an account or a cloud service holding it, [Screen Time History](/) is built for that: a Mac app (macOS 14 or later) that keeps every day from the day you install it, with your iPhone included through Share Across Devices, and backs it up only to your own iCloud.
