---
title: Chrome screen time: see website time in Chrome on Mac and iPhone
description: Screen Time always shows Google Chrome as an app, but per-website time in Chrome is patchy, especially on Mac. How to check it, limit sites, and fill the gaps.
question: Does Screen Time track websites in Chrome?
updated: 2026-12-02
related: safari-screen-time, screen-time-website-history, mac-screen-time-by-app, track-mac-app-usage, screen-time-not-showing-apps, screen-time-for-work-mac
schema: howto
---
**Screen Time always counts Google Chrome as an app, but its website-by-website view is reliable mainly for Safari.** On iPhone and iPad, sites you open in Chrome can appear in **Most Used** by domain, and website limits apply in Chrome too. On a Mac, Chrome usually shows up only as one line, **Google Chrome**, under **Apps**, so you see your total browser time but not which sites it went to. If you need per-site time on a Mac, Safari gives it to you; Chrome generally doesn't.

## See Chrome time on Mac

1. Choose **Apple menu > System Settings** > **Screen Time**.
2. Click **App & Website Activity**.
3. Under **Apps**, find **Google Chrome** for your total Chrome time per day or week.
4. Click **Websites**. Sites you browsed in Safari are listed; sites from Chrome may be missing or incomplete.

If Chrome is your main browser and it sits at the top of your Mac's app list, that's normal: it's where most work happens. The useful question is what share of it is work. Without per-site data from Chrome, the hourly chart helps a little: Chrome at 11 p.m. is rarely spreadsheets. See [Mac screen time by app](/mac-screen-time-by-app/).

## See Chrome time on iPhone or iPad

1. **Settings** > **Screen Time** > **Daily Average** (on iOS 26 and earlier: **See All App & Website Activity**).
2. Choose **Week** and tap **Chrome** under **Most Used** for the app total.
3. Look in the same list for domains such as `youtube.com`. On iPhone and iPad, Chrome is built on Apple's browser engine, and sites visited in it can appear in the list, though not always as completely as Safari's.

## Chrome's own tools

Chrome has no time-spent dashboard or daily timer for adults.

- **History** (Cmd-Y on Mac, or **History** in the menu) lists pages and visit times, not how long you stayed.
- **Google Family Link** manages Chrome for supervised children's Google accounts, mainly on Android and Chromebooks; on Apple devices, Screen Time is the tool that limits the device.
- **Extensions** from the Chrome Web Store can track time per site. They see everything you browse, so check the developer and permissions before installing one.

## Limit websites when you use Chrome

### iPhone and iPad

Website limits in Screen Time apply in Chrome as well as Safari:

1. **Settings** > **Screen Time** > **Time Allowances** (on iOS 26 and earlier: **App Limits**).
2. Add a limit, open **Websites** and add the domain, for example `reddit.com`.
3. Set a daily time.

### Mac

On a Mac, website limits and **Content & Privacy** website filters are reported by many users to apply fully only in Safari. Two options that do work in Chrome:

- **Limit the Chrome app itself** under **Time Allowances** (on macOS 26 and earlier: **App Limits**). Blunt, but effective for evening browsing.
- **Use Safari for the sites you want to limit**, and keep Chrome for work.

For children on a Mac, the reliable route is to allow only Safari (or browsers that support Apple's Screen Time) and set web restrictions there. In iOS 27 and macOS 27, Apple's **Ask to Browse** works in Safari and other supported browsers ([Apple Support](https://support.apple.com/127512)). This page doesn't cover ways around a parent's limits.

## Why Chrome and website totals don't match

- **Chrome counted as an app, sites not counted.** On Mac, your Websites list can be much smaller than your Chrome total.
- **Several Chrome profiles** are all one app to Screen Time.
- **Chrome in the background.** Screen Time counts Chrome while it's the active window, not while it plays audio behind another app.
- **Web apps from Chrome** (installed via "Install page as app") can appear as separate apps on Mac.

## Keeping Chrome time over months

Screen Time keeps about four weeks of the Chrome total. [Screen Time History](/) is a Mac app that stores every day of Apple's Screen Time data from installation, so you can see Chrome's share of your Mac time by month and hour of day, next to your iPhone via Share Across Devices, and export it per day. It reads what Apple records: if Screen Time doesn't have per-site data from Chrome, neither does the app. It doesn't block anything and can't recover older days.

## Common questions

### Why doesn't Screen Time show websites from Chrome on my Mac?

Screen Time's website tracking on Mac is built around Safari. Chrome is still counted as an app.

### Is there a Chrome setting to turn on Screen Time?

Not a standard one. Some users mention experimental Chrome flags, but Google doesn't document them as a supported feature, and they can change or disappear.
