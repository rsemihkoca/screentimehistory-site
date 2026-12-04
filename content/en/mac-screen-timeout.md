---
title: "Mac screen timeout: change screen saver and display sleep time"
description: Change how long your Mac waits before the screen saver starts or the display turns off in System Settings > Lock Screen. How to keep the screen on, and why the timer seems ignored.
question: How do I change the screen timeout on my Mac?
updated: 2026-12-03
related: iphone-auto-lock-time, screen-time-on-mac, screen-time-not-adding-up, screen-time-for-work-mac, where-is-screen-time-on-mac
schema: howto
---
**Open System Settings > Lock Screen. There you set three timers: Start Screen Saver when inactive, Turn display off on battery when inactive, and Turn display off on power adapter when inactive.** Pick a longer time, or Never, to keep the screen on. The same page has **Require password after screen saver begins or display is turned off**, which decides how soon you need to unlock again. Desktop Macs show only one display timer, because they have no battery.

## Change the screen timeout

1. Open the **Apple menu** > **System Settings**.
2. Click **Lock Screen** in the sidebar (scroll down if you don't see it).
3. Set **Start Screen Saver when inactive** to the idle time you want, or **Never**.
4. Set **Turn display off on battery when inactive** and **Turn display off on power adapter when inactive**. On a MacBook these are separate, so you can keep a short timer on battery and a long one when plugged in.
5. Set **Require password after screen saver begins or display is turned off**. "Immediately" is the safest; a few minutes is handy at home.

To choose which screen saver appears, open **System Settings > Screen Saver**.

If a small warning symbol appears next to the screen saver timer, the display is set to turn off before the screen saver would start, so you'd never see it. Make the display timer longer than the screen saver timer, or ignore it if you don't care about the screen saver.

## Keep your Mac screen on

- **For good:** set the display timers to **Never**. On battery this drains the MacBook faster.
- **Keep the Mac awake with the display off:** on a MacBook, open **System Settings > Battery > Options** and turn on **Prevent automatic sleeping on power adapter when the display is off**. Downloads and backups keep running while the screen sleeps.
- **Just for now:** open Terminal and type `caffeinate -d`. The display stays on until you close the window or press Control-C. `caffeinate -d -t 3600` keeps it on for one hour.
- **With the mouse:** in **System Settings > Desktop & Dock > Hot Corners**, assign a corner to **Disable Screen Saver**, or to **Put Display to Sleep** if you want a quick way to turn it off.

Video players and presentation apps usually stop the display from sleeping while they're playing.

## Timeout ignored or too short

- **It turns off sooner than you set:** check that you changed the right timer. On battery, the battery timer applies even if the power adapter one is set to Never.
- **It never turns off:** an app may be holding the display awake. Open **Activity Monitor**, click the **Energy** tab and look for "Yes" in the **Preventing Sleep** column. Browser tabs playing video are a common cause.
- **The Mac asks for a password too often:** the **Require password** setting starts counting when the screen saver begins or the display turns off, so a short display timer plus "Immediately" means frequent unlocks.
- **Managed Mac:** on a work Mac, a profile from your company may lock these options. They appear greyed out.

## Screen timeout vs Screen Time

They sound alike but do different jobs. The screen timeout decides when the display goes dark. **Screen Time** (**System Settings > Screen Time > App & Website Activity**) counts how long you use each app. A long timeout can matter here: if you walk away with an app open and the screen stays on, that idle time can end up in your app totals, which is one reason daily numbers sometimes look too high. See [why Screen Time doesn't add up](/screen-time-not-adding-up/) for other causes.

On iPhone, the equivalent setting is Auto-Lock: [how to change the iPhone screen lock time](/iphone-auto-lock-time/).

## Common questions

### What's a good screen timeout for a Mac?

For a laptop, 2 to 5 minutes on battery and 10 to 15 minutes on power is a common choice. Shorter saves battery and keeps the Mac safer when you step away.

### Is the screen saver the same as sleep?

No. The screen saver is an animation on an awake Mac. Display sleep turns the screen off. System sleep pauses the whole Mac.

### Does the screen saver protect the display?

Modern displays don't need it to prevent burn-in. Today it's mostly a lock-screen look; turning the display off saves more energy.

## Where Screen Time History helps

If you change your timeout and want to see whether odd, long sessions stop showing up, [Screen Time History](/) keeps your Mac's Screen Time every day from install, with an hour-by-hour heatmap, so you can compare weeks before and after the change, well past Apple's four-week window.
