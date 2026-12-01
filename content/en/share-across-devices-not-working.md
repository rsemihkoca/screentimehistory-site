---
title: Screen Time Share Across Devices not working? Fixes
description: Share Across Devices needs the same Apple Account on every device and the toggle on in each one. How to check both, and what to do when sync is slow.
question: Why is Screen Time Share Across Devices not working?
updated: 2026-12-01
related: screen-time-on-mac, screen-time-not-updating, screen-time-not-showing, mac-screen-time-history, screen-time-wrong
schema: howto
---
**Check two things first: the same Apple Account, and the toggle on every device.** Share Across Devices only combines devices that are signed in to the same Apple Account, and Apple says the option has to be turned on separately on each device you want included. If both are right, the problem is usually timing: usage syncs through iCloud and can lag by hours, especially when a device is asleep, offline or in Low Power Mode.

## Set up Share Across Devices correctly

1. On iPhone, open **Settings** and tap your name at the top. Note the Apple Account email.
2. On Mac, open **System Settings** and click your name at the top of the sidebar. Confirm it's the same Apple Account.
3. On iPhone, go to **Settings** > **Screen Time** > **Manage Screen Time** and turn on **Share Across Devices** (on iOS 26 and earlier: scroll down in **Settings** > **Screen Time**).
4. On Mac, go to **System Settings** > **Screen Time**, scroll down and turn on **Share Across Devices**.
5. Make sure **App & Website Activity** is on on both devices.
6. Connect both devices to Wi-Fi, unlock them, and leave them for a while.
7. On Mac, open **App & Website Activity** and check the **Device** pop-up menu for your iPhone.

Repeat steps 3 and 5 on any iPad you want included.

## What usually goes wrong

### Different Apple Accounts

The most common mismatch: the Mac is signed in with one account (an old one, a work one, or a family member's) and the iPhone with another. Screen Time can't combine them. A child's devices are a separate case: they appear for the parent through Family Sharing, not through Share Across Devices.

### The toggle is on only one device

Turning it on on iPhone doesn't turn it on on the Mac. Apple's guide is explicit that each device needs it.

### Sync delay

There's no fixed sync schedule. A Mac may show your iPhone's usage from earlier in the day, or yesterday's total only today. If the iPhone appears in the **Device** pop-up menu but with old numbers, give it time before changing anything. Devices that are locked, asleep or in Low Power Mode tend to sync later; that last point comes from community reports, not Apple documentation.

### Software versions far apart

Very different iOS and macOS versions can behave inconsistently. Updating both to current versions is the simplest fix.

### iCloud problems

If iCloud itself has trouble on a device (a pending sign-in prompt, a terms update to accept in Settings), Screen Time sync can stall with it. Check for alerts under your name in Settings and System Settings.

## If it still doesn't sync

These are commonly suggested in Apple's community forums rather than official Apple steps:

- Turn **Share Across Devices** off on both devices, restart them, then turn it on again.
- Sign out of the Apple Account on the Mac and back in. This can reset Screen Time on the Mac.
- As a last resort, turn App & Website Activity off and on. It deletes that device's history, so save screenshots first.

Keep in mind that synced data follows Apple's roughly four-week window. Share Across Devices is not a long-term archive; see [Mac Screen Time history](/mac-screen-time-history/).

## Where Screen Time History helps

[Screen Time History](/) relies on Share Across Devices to include your iPhone: it reads the iPhone usage that has synced to the Mac, so it needs this sync working first. Once it is, the app keeps every synced day, iPhone and Mac side by side, from the day you install it, instead of losing them after about four weeks.
