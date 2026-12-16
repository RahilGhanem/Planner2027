# Rahil Diaries · Planner 2027

A personal React and Vite journal. The first screen is the whole year, with Monday-first weeks and dates checked against the [Algeria calendar](https://www.timeanddate.com/calendar/?country=123&year=2027). No internet connection is required for date calculations.

## Run locally

Install Node.js 24 or newer, then run these commands in a terminal.

```sh
git clone https://github.com/RahilGhanem/Planner2027.git
cd Planner2027
npm ci
npm start
```

Open the local URL printed by Vite. Use the same URL and port each time to access your saved data. Use http://localhost:5173. Run `npm test` for model and backend checks. For development use `npm run dev` instead of `npm start`. Both serve a local Node.js API. A static-only host cannot run this version.

## Using the planner

- Choose a date to check rituals, add one-off tasks, save reflections and attach multiple pictures. Open Today works even outside 2027. The app checks the local clock every 15 seconds and on focus. The year view marks elapsed dates independently of progress.
- Prayer break excludes five prayers from the daily score. Qiyam is optional. The score counts daily rituals and personal tasks, independent of study exercises and longer-term goals.
- Check each completed surah from Ya-Sin to Al-Kahf. Older sequential passage logs credit full surahs. Manual checks override earlier logs.
- Use the monthly chart on the home page to compare 2027 activity by metric. Weekly goals are attributed to the Monday of the week.
- Open a date to add, edit or delete events. Each month shows its event list and marked days. The landing calendar covers 2027.
- Weeks start on Monday. Monthly research, adventure and portfolio goals are separate from lifetime firsts. The album brings entries from all dates together.

## Personal data

The local Node server stores the journal, including compressed photos, in SQLite at `~/.rahil-diaries/diary.sqlite` outside the repository. A browser key stored in localStorage selects your journal. No cloud sync or account recovery. Anyone using this browser profile can read the journal. The file and backups are unencrypted. Keep the computer and its backups private. Do not expose the server on a network.

On first launch at the same browser origin, the app imports the existing IndexedDB journal and leaves that older copy in place. Changing origin, clearing browser data or using another profile can lose the key and open a different journal. Export JSON before switching. Restore replaces the current journal. Keep original photos separately. Requests including migrations and restores are limited to 128 MiB. If a stale tab reports a failed save, export its changes before reloading. Use one editing tab.

## Cycle & Ramadan

Choose a date to log period days, breaks, missed fasts and notes independently. The make-up ledger spans years. Assign one later date to each completed make-up fast. Annual charts use the calendar month of the missed or completed fast.
 
## Rahil Diaries

The entry screen displays one original quote per local calendar date. February 29 shares February 28’s quote outside the planner year. Click a month heading to zoom into that month and see the event list. Charts show 2027 only.

Use Prayers to select a day and explicitly record missed prayers, completed prayers or a break. Unchecked entries default to unlogged. Optional Qiyam is counted separately. My goals covers the June defence and July 2027 graduation.

## Phone edition

Run `npm run build:phone` for the installable static build. Each push to main runs tests and uploads the phone build as the rahil-phone Actions artifact. Hosting is separate. The hosted build uses IndexedDB on each device and does not contact your computer. Install first, then restore a trusted private JSON backup in the installed app. Restore replaces the current phone journal. Clearing site data or uninstalling may erase it. Keep backups off GitHub.
