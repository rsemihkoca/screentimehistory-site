---
title: "Screen Time Schedule in iOS 27: time windows explained"
description: How iOS 27's Screen Time Schedule works: schedules, time windows, allowed categories, Always Allowed and Time Allowances together, with example setups for adults and kids.
question: How does Screen Time Schedule work in iOS 27?
updated: 2026-12-02
related: screen-time-downtime, app-limits-iphone, screen-time-ios-27-changes, screen-time-family-sharing, screen-time-before-bed, screen-time-not-blocking-apps
schema: howto
---
**Screen Time Schedule is iOS 27's replacement for Downtime.** Instead of one on/off period, you create schedules for chosen days, and each schedule is split into named time windows. For each window you pick which Time Allowance categories are available; apps outside them are blocked, while Always Allowed apps and contacts keep working. Set it in **Settings > Screen Time > Screen Time Schedule**. If you just need the basic Downtime steps, see [Screen Time Downtime](/screen-time-downtime/).

## The building blocks

- **Schedule:** a set of days (for example Monday to Friday) with its own routine. You can have separate weekday, weekend and custom schedules.
- **Time window:** a named block inside a schedule, with a start and stop time. Apple's examples for children are **Before School**, **School** and **After School** ([Apple](https://support.apple.com/guide/child-safety/k6zl0kw9zbgr/web)).
- **Categories:** the same categories used by Time Allowances (Games, Social Media, Entertainment, and any you add). A window lists which categories are available during it.
- **Always Allowed:** apps and people that are available all the time, whatever the window.
- **Match Screen Time Schedule:** a switch in Time Allowances that applies your allowances only during scheduled times.

## Create a schedule

From Apple's [iPhone User Guide for iOS 27](https://support.apple.com/guide/iphone/set-schedules-and-time-allowances-iphb0c7313c9/27/ios/27):

1. Open **Settings** and tap **Screen Time**, then **Screen Time Schedule**.
2. Turn on **Schedule**.
3. Tap **Add Schedule**, select the days, and tap **Done**.
4. Tap a time window to:
   - rename it by tapping its name,
   - change its start or stop time,
   - choose which Time Allowance categories are allowed (if none appear, create categories first in **Time Allowances > Manage Categories**),
   - see the **Always Allowed** apps and contacts,
   - remove it with **Delete this Time Window**.

To turn the whole thing off, go back to **Screen Time Schedule** and turn off **Schedule**.

## How windows and allowances work together

A window decides *which* categories are open. Time Allowances decide *how long* they can be used. Apple says apps can be used until they reach either their category's allowance or the overall total. With **Match Screen Time Schedule** on, the allowances apply during your scheduled times. Always Allowed apps sit outside both.

So if Social Media is allowed in your "Evening" window with a 30-minute allowance, you get up to 30 minutes of it in total, and only while an allowing window is active.

## Example setups

**An adult who wants quieter evenings**
- Weekdays: a "Work" window with Productivity allowed, an "Evening" window with Entertainment allowed, and a "Night" window from 22:30 with nothing but Always Allowed apps.
- Weekends: a single long window with Social Media and Entertainment, and the same "Night" window.
- Always Allowed: Phone, Messages, Maps, an alarm or sleep app.
See [screen time before bed](/screen-time-before-bed/) for why the night window matters most.

**A child's school days** (set by a parent from **Settings > Family** > child's name > **Screen Time Schedule**)
- **Before School:** Education only.
- **School:** nothing beyond Always Allowed contacts and essential apps.
- **After School:** Games and Entertainment, with Time Allowances capping each.
The full family setup is in [Screen Time with Family Sharing](/screen-time-family-sharing/).

## For parents: changing today's schedule

On iOS 27, a child's Screen Time page in Family settings has quick actions to pause device use, allow unlimited time, or change the schedule for the day ([Apple](https://support.apple.com/guide/child-safety/k6zl0kw9zbgr/web)). Press reports add that Always Allowed apps and contacts stay available during a pause ([9to5Mac](https://9to5mac.com/2026/06/10/apple-is-giving-screen-time-and-parental-controls-a-long-overdue-upgrade-in-ios-27/)).

## Requirements

Apple says Screen Time Schedules need iOS 27, iPadOS 27, macOS 27, watchOS 27 or visionOS 27 or later on all your devices, and on every device in a Family Sharing group. A device stuck on iOS 26 keeps using Downtime instead. On a Mac, the same option is in **System Settings > Screen Time > Screen Time Schedule**.

## If the schedule doesn't block anything

Check that a Screen Time passcode is set, that the app isn't Always Allowed, and that the window really excludes its category. More in [Screen Time not blocking apps](/screen-time-not-blocking-apps/).

## Common questions

### Is Screen Time Schedule the same as Downtime?

It does the same job with more control. Downtime had one start and end time; a schedule has several named windows per day and works with categories.

### Can I have a different schedule on weekends?

Yes. Add one schedule for weekdays and another for weekend days.

### Does it block calls?

Apps and contacts on the Always Allowed list stay available, so keep Phone and the people who must be able to reach you there. For a child, who they can contact is set separately in [Allowed Contacts](/communication-limits/).

### Where are the old Downtime settings after updating?

They're replaced by the new schedule once all devices run version 27. Parents with existing controls are prompted to review them, according to Apple. Check what came across and adjust the windows.
