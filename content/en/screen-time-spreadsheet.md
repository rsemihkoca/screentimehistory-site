---
title: Track Screen Time in a spreadsheet (Excel or Google Sheets)
description: A simple spreadsheet layout and formulas to log your Screen Time in Excel, Numbers or Google Sheets, what to record each week, and how to fill it automatically on a Mac.
question: How do I track my Screen Time in a spreadsheet?
updated: 2026-12-02
related: screen-time-csv-export, export-screen-time-data-iphone, export-screen-time-data-mac, keep-screen-time-history-forever, screen-time-calculator, screen-time-trends
faq: true
---
**Apple has no export button, so a Screen Time spreadsheet is filled by hand or from a Mac.** The easy routine: once a week, before the data ages out, open Screen Time and type each day's total (and a few top apps) into a sheet. Simple formulas then give you weekly, monthly and yearly averages that Screen Time itself never shows. On a Mac you can skip the typing and export per-day data instead.

## A layout that works

One row per day keeps everything flexible:

| Date | Device | Total (min) | Pickups | Top app | Top app (min) | Note |
|---|---|---|---|---|---|---|
| 2026-11-30 | iPhone | 212 | 87 | Safari | 48 | travel day |
| 2026-11-30 | Mac | 395 | | Xcode | 160 | |

Tips:

- **Store minutes, not "3h 32m".** Numbers in minutes are easy to sum and average. Convert for display later: `=A2/60` for hours.
- **One row per device per day.** Then you can total all devices or filter to one.
- **Add a note column.** "Sick", "holiday", "exam week" explains spikes months later.

## Fill it from Screen Time (iPhone or iPad)

1. Open **Settings** > **Screen Time** > **Daily Average** (on iOS 26 and earlier: **See All App & Website Activity**).
2. Tap **Day** and step back to the oldest day you haven't logged yet.
3. Copy the total, pickups and top apps into the sheet, then move forward a day.

Do this weekly, and at least every three weeks: Screen Time keeps only about four weeks, so days you miss are lost. A weekly screenshot of the report is a good backup. [Export Screen Time data on iPhone](/export-screen-time-data-iphone/) explains the options.

## Fill it from a Mac

On a Mac, Screen Time data can be read from the system's database with Full Disk Access. [Screen Time CSV export](/screen-time-csv-export/) has a ready-made query that writes one row per app per day, which opens directly in Excel, Numbers or Google Sheets. With Share Across Devices on, that can include iPhone usage too, depending on the macOS version.

## Useful formulas

Assuming dates in column A and minutes in column C (Excel and Google Sheets):

- **Weekly total:** `=SUMIFS(C:C, A:A, ">="&F1, A:A, "<"&F1+7)` where F1 is the week's start date
- **Monthly average per day:** `=AVERAGEIFS(C:C, A:A, ">="&DATE(2026,11,1), A:A, "<"&DATE(2026,12,1))`
- **Average of the last 28 days:** `=AVERAGEIFS(C:C, A:A, ">="&TODAY()-28)`
- **Hours instead of minutes:** wrap any result in `/60`
- **One device only:** add `, B:B, "iPhone"` to the SUMIFS/AVERAGEIFS conditions

If you have several devices per day, average by day first (a pivot table with Date as rows and SUM of Total) so a day with two devices doesn't count twice.

For a chart, select the Date and Total columns and insert a line chart; a 7-day moving average (`=AVERAGE(C2:C8)` dragged down) makes the trend easier to see. See [Screen Time trends](/screen-time-trends/) for what to look for.

## Common questions

### Can I export Screen Time to Excel directly from iPhone?

No. iOS has no export for Screen Time. You can type numbers in, save screenshots, or read the synced data on a Mac.

### Is there a Screen Time spreadsheet template?

The layout above is all you need: date, device, minutes, pickups, top app and a note. Keep it plain so formulas work in any app.

### How often should I update it?

Weekly. That's frequent enough to never lose days to the four-week limit, and quick enough to keep up.

## Where Screen Time History helps

[Screen Time History](/) is a Mac app that does the logging for you: it keeps every day of Screen Time from the day it's installed, including your iPhone when Share Across Devices is on, and can export per-app, per-day data whenever you want it in a spreadsheet.
