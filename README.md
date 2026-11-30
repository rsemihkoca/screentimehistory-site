# Screen Time History

Website: https://screentimehistory.com

Have an idea or found a problem? Use the [feedback form](https://screentimehistory.com/#feedback).
Works on your Mac? Send your macOS version with the [feedback form](https://screentimehistory.com/#feedback) and we'll add it to the tested list.

This repository holds only the website.

## Feedback form setup (once)

The form on the site posts to `/api/feedback`; `src/worker.js` emails it to you through Cloudflare Email Routing.

1. Cloudflare dashboard, screentimehistory.com, Email, Email Routing: enable it, and add and verify your inbox under Destination addresses.
2. `npx wrangler secret put FEEDBACK_TO` and enter that inbox address.
3. `npx wrangler deploy`
