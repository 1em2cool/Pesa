# Pesa — Daily Expense & Wealth Tracker (v7)

A calm, layered, offline-first personal finance tracker for Android and desktop browsers. Built with plain HTML, CSS, and JavaScript—zero build steps, zero trackers, 100% backwards compatibility with existing local data (`pesa.daily.v1`), and optional direct Google Drive backup.

## What's New in v7

- **Daily Income & Flexible Variable Monthly Income:** Log daily earnings, hustle cash, or weekly freelance payouts directly from the **Daily income** card (below Hourly pace) or the `(+)` sheet. Works with or without a recurring salary—plus optional per-month custom base overrides—so your **Available balance** (`Income − Spent − Invested`) adapts naturally month to month.
- **Google Drive Backup & Session Auto-Backup (Option 1):** Direct client-side backup & restore of `pesa-backup.json` using Google Identity Services and the restricted `drive.file` scope (Pesa can only access its own backup file). Includes debounced auto-backup while your session is active, plus Android Web Share fallback.
- **Privacy Mask Mode:** One-tap eye toggle in the header gently blurs monetary figures when checking balances in public.
- **Records Search, Better Totals & Mobile Polish:** Instant search across notes/categories/amounts, separated `Spent` vs `Invested` summary header, paginated list for multi-year history, non-wrapping Month cap header, full Daily/Non-Daily/Invest Year trend filters, and metadata-line type tags.
- **Reliability & Architecture Fixes:** Split cleanly into `index.html`, `styles.css`, `app.js`, and `drive.js`; upgraded `sw.js` to network-first for app updates; fixed Tally date stepper sync, Safe-to-Spend over-budget behavior, quick-preset note preservation, midnight date rollover, toast/modal layering, and strict backup validation.

## Setting Up Google Drive Backup (Free, ~3 Minutes)

Because Pesa runs 100% statically (e.g., on GitHub Pages) with no backend server, Google Drive backup uses your own free OAuth Web Client ID:

1. Go to [Google Cloud Console](https://console.cloud.google.com/) and create a free project (no billing required).
2. Under **APIs & Services → Library**, enable **Google Drive API**.
3. Under **APIs & Services → OAuth consent screen**, choose **External** (leave in Testing mode) and add your Gmail address under **Test users**.
4. Under **APIs & Services → Credentials**, click **Create Credentials → OAuth client ID → Web application**.
5. Under **Authorized JavaScript origins**, add your Pesa URL origin (for example `https://1em2cool.github.io` — Pesa also displays the exact origin with a Copy button inside **Records → Google Drive backup → Set up Drive**).
6. Paste the generated Client ID (`….apps.googleusercontent.com`) into Pesa and tap **Backup to Drive**.
