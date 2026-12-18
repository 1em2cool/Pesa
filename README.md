# Pesa — Daily Expense & Wealth Tracker (v6)

A calm, layered, offline-first personal finance tracker for Android and desktop browsers. Built with plain HTML, CSS, and JavaScript—zero accounts, zero trackers, and 100% backwards compatibility with existing local data (`pesa.daily.v1`).

## What's New in v6

- **Fixed Date Sync & Pull-to-Refresh:** Unified date state refreshes `Today` and `Records` live whenever you step dates, `overscroll-behavior-y: contain` prevents accidental browser reloads, and `sessionStorage` remembers your active view and date. Includes a one-tap **Today** jump chip whenever viewing past dates.
- **Day · Month · Year Views:** Step smoothly across Days, Months, and Years inside the same 3-layer overlapping card stack.
- **Separate Daily, Non-Daily & Invest Flows:** Switch cleanly inside the floating `(+)` pop-up. Non-daily bills never break your Daily Cap, and Investments drive dedicated Monthly & Annual Investment Pace bars.
- **Monthly & Annual Trends + Drill-Down:** Inspect Jan–Dec category or investment trends, tap any month bar (or day bar) to drill straight in, and open the editorial **Year in Review** recap card.
- **Safe-to-Spend Helper & Full PWA Icons:** Built-in `Remaining Monthly Cap ÷ Days Left` calculator inside the Daily Cap sheet, expanded CSV export with `Type`, and bundled `192×192` + `512×512` PNG icons.
