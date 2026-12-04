---
title: "How to lock apps on iPhone without Screen Time (Require Face ID)"
description: Since iOS 18 you can lock any app with Face ID without Screen Time: touch and hold the app and choose Require Face ID. How it works, how to hide an app, which apps can't be locked, and other options.
question: How do I lock apps on iPhone without Screen Time?
updated: 2026-12-03
related: app-limits-iphone, screen-time-passcode, content-privacy-restrictions-iphone, screen-time-privacy-who-can-see, focus-mode-iphone
schema: howto
---
**On iOS 18 and later, touch and hold the app on the Home Screen, tap Require Face ID (or Touch ID or Passcode, depending on your iPhone), and confirm.** From then on the app opens only after your face, fingerprint or passcode. You don't need Screen Time or a separate passcode for this, and you can also hide the app so it doesn't appear on the Home Screen at all. On older iOS versions there's no built-in app lock; the closest option is a Screen Time limit.

## Lock an app with Face ID

1. Find the app on the Home Screen or in the App Library.
2. Touch and hold its icon until the menu appears.
3. Tap **Require Face ID** (or **Require Touch ID** / **Require Passcode**).
4. Tap **Require Face ID** again to confirm and authenticate.

Now, whenever you or anyone else opens the app, iPhone asks for Face ID first. If Face ID fails, it falls back to your iPhone passcode.

To remove the lock, touch and hold the app again and tap **Don't Require Face ID**.

## Lock and hide an app

In step 4, choose **Hide and Require Face ID** instead. The app disappears from the Home Screen and moves into a **Hidden** folder at the bottom of the App Library, which itself opens only with Face ID. Its notifications don't show, and it doesn't appear in search.

Only apps you downloaded can be hidden. Apps that came with the iPhone can be locked but not hidden.

## What a locked app hides

- **Content in search:** messages, emails or notes from a locked app don't appear in Spotlight search results.
- **Notification previews:** you still get notified, but the message text isn't shown until you unlock the app.
- **Other places:** content from the app is kept out of Siri suggestions and similar places while it's locked.

Some apps can't be locked, including a few system apps such as **Settings** and **Camera**. The menu item simply doesn't appear for them.

## Locking apps with Screen Time instead

The Face ID lock is about privacy: it keeps other people out. It doesn't limit how long *you* use an app, because your own face unlocks it every time. If what you want is a time limit, for yourself or a child, Screen Time is still the tool:

- **Time Allowances** (on iOS 26 and earlier: **App Limits**) lock an app after a daily amount of use. See [app limits on iPhone](/app-limits-iphone/).
- **Screen Time Schedule** (on iOS 26 and earlier: **Downtime**) blocks apps during set hours.
- A **Screen Time passcode** that someone else knows makes those limits hard to dismiss. See [Screen Time passcode](/screen-time-passcode/).

## Other ways to keep people out of an app

- **Guided Access** (**Settings > Accessibility > Guided Access**): when you hand your phone to someone, it locks the iPhone to a single app until you end the session with your passcode or Face ID.
- **In-app locks:** many messaging, banking and notes apps have their own Face ID setting in their privacy or security options.
- **Hidden album in Photos:** the Hidden and Recently Deleted albums already require Face ID by default.

## Troubleshooting

- **No "Require Face ID" option:** update to iOS 18 or later in **Settings > General > Software Update**. If it's still missing, the app is one that can't be locked.
- **Option is greyed out or doesn't work:** Face ID or a passcode must be set up in **Settings > Face ID & Passcode**.
- **Locked on iPhone but not on iPad:** the lock is set per device. Repeat the steps on each one.
- **A child's iPhone:** a child can lock their own apps, which a parent may not want. Use Screen Time content restrictions in Family Sharing for supervised devices; see [content and privacy restrictions](/content-privacy-restrictions-iphone/).

## Common questions

### Can you lock an app with a different passcode than your iPhone's?

No. The lock uses Face ID, Touch ID or your iPhone passcode. A separate code is only possible with an app's own lock setting, or with a Screen Time passcode.

### Does locking an app stop it from tracking screen time?

No. Locked apps still count in Screen Time like any other app.

### Can someone see that I locked an app?

The icon stays visible unless you hide it. Hidden apps leave a Hidden folder in the App Library, but its contents need Face ID.
