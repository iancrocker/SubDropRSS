# ◈ SubDropRSS

**Drop the YouTube account, keep the subscriptions.**

SubDropRSS is a lightweight, zero-dependency browser bookmarklet which generates YouTube RSS feed URLs—including feeds for long-form videos only, shorts only. Run it on any YouTube channel page or video watch page to follow creators in your favourite RSS reader without a Google account.

## Features
* **Works on Channel & Video Pages:** Extracts channel metadata whether you are browsing a creator's home tab (`/@Handle`) or watching a specific video (`/watch?v=...` or `/shorts/...`).
* **Format-Filtered RSS Feeds:** Automatically generates direct XML feed URLs for:
  * **All Content (`UC`):** Every upload (regular videos, Shorts, and past live streams).
  * **Long-Form Videos Only (`UULF`):** Standard videos only, filtering out Shorts.
  * **Shorts Only (`UUSH`):** YouTube Shorts only.
* **SPA-Safe:** Fetches live page metadata so it works reliably even when navigating internally across YouTube without a full page reload.
* **Clean, Native UI:** Opens a dark-mode overlay with one-click **Copy** buttons and **Escape-key** dismissal. Built using Trusted Types / CSP-safe DOM methods.

## Installation

For easy drag-and-drop installation visit **[SubDropRSS Install Page](https://iancrocker.github.io/SubDropRSS/)**.

### Manual Setup
1. Open [bookmarklet.txt](bookmarklet.txt) and copy the entire single-line `javascript:...` snippet.
2. In your browser, create a new bookmark on your bookmarks bar (e.g., right-click the bookmarks bar → **Add page...** or **Add bookmark...**).
3. Set the **Name** to `SubDropRSS`.
4. Paste the copied snippet into the **URL** (or **Location**) field and save.

## Usage
1. Navigate to any YouTube channel page or individual video page.
2. Click **SubDropRSS** on your bookmarks bar.
3. Click **Copy** next to your preferred RSS feed (`All Content`, `Long-Form Videos`, or `Shorts Only`) and paste it into your RSS reader.
4. Press `Esc` or click `×` to close the overlay.

## Files in This Repository
* **`bookmarklet.txt`** — Minified, URL-encoded one-liner ready to paste into a browser bookmark.
* **`index.html`** — HTML file to serve SubDropRSS Install Page
* **`README.md`** — Documentation and setup instructions.
* **`subdroprss.js`** — Cleanly formatted, readable source code for editing or customising.

---

Find SubDropRSS useful? Feel free to [buy me a coffee on Ko-fi](https://ko-fi.com/iancrocker).
