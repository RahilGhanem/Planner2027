# Rahil Diaries · Planner 2027

A personal React and Vite journal. The first screen is the whole year, with Monday-first weeks and dates checked against the [Algeria calendar](https://www.timeanddate.com/calendar/?country=123&year=2027). No internet connection is required for date calculations.

## Run locally

Install Node.js 22.12+ or 24, then run these commands in a terminal.

```sh
git clone https://github.com/RahilGhanem/Planner2027.git
cd Planner2027
npm ci
npm run dev
```

Open the local URL printed by Vite. Use the same URL and port each time to access your saved data. Run `npm test` for model checks and `npm run build` for a static build in dist. Use `npm run preview` to preview it on a separate origin.

## Using the planner

- Choose a date to check rituals, add one-off tasks, save reflections and attach multiple pictures. Open Today works even outside 2027. The app checks the local clock every 15 seconds and on focus. The year view marks elapsed dates independently of progress.
- Prayer break excludes five prayers from the daily score. Qiyam is optional. The score counts daily rituals and personal tasks, independent of study exercises and longer-term goals.
- Check each completed surah from Ya-Sin to Al-Kahf. Older sequential passage logs credit full surahs. Manual checks override earlier logs.
- Use the monthly chart on the home page to compare 2027 activity by metric. Weekly goals are attributed to the Monday of the week.
- Open a date to add, edit or delete events. Each month shows its event list and marked days. The landing calendar covers 2027.
- Weeks start on Monday. Monthly research, adventure and portfolio goals are separate from lifetime firsts. The album brings entries from all dates together.

## Personal data

IndexedDB database rahil-2027, object store journal, holds the checks, notes and photo album on this browser profile and origin. No login, server upload or cross-device sync. Local data is unencrypted. Anyone using this browser profile can open the journal. Photos are resized to at most 1400 pixels on the long edge and saved as JPEG. Keep originals separately. Large albums may slow down saves or reach browser limits.

Export a private JSON backup regularly and before changing browsers, addresses or devices. Restore replaces your current entries. To migrate from the standalone version, export there and restore here. Never commit personal backups. Clearing browser data can erase your journal.

## Rahil Diaries

The entry screen displays one original quote per local calendar date. February 29 shares February 28’s quote outside the planner year. Click a month heading to zoom into that month and see the event list. Charts show 2027 only.

Use Prayers to select a day and explicitly record missed prayers, completed prayers or a break. Unchecked entries default to unlogged. Optional Qiyam is counted separately. My goals covers the June defence and July 2027 graduation.
