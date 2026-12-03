<img src="icons/icon.svg" width="72" alt="" align="right">

# 0n0 WorkLog

**A work-day journal and Kanban board in a single HTML file.**
zero install · zero server · zero cloud

[Polski](README.pl.md) · [Changelog](CHANGELOG.md) · [Live demo](https://worklog.0n0.pl/)

![Tasks view](docs/screenshots/tasks.png)

0n0 WorkLog helps you not lose track during the day. You start a task, an urgent issue comes in,
you switch, come back – and at the end of the day you know exactly what you did, when, and why.
It is a single HTML file that runs offline in your browser, so there is nothing to install,
nothing that needs admin rights, no account and no server. Your data never leaves your computer.

> **Beta (0.x).** Everything works and older data is migrated automatically, but the interface
> and data format may still change before 1.0.

## Features

**Work journal**
- Several tasks at once with **Start / Pause / Resume / Finish** timestamps. Starting a task can pause
  the others automatically.
- Timeline of every task with notes, **screenshots (Ctrl+V)**, screen capture with cropping, and any file attachments.
- **Links between tasks**: continuation, consequence, fix, rollback, related. You can link to
  something you finished yesterday and see the whole chain.
- Ticket / change number, tags, a "change date" when it differs from when you worked on it.
- Edit events afterwards, or record one with a different time ("I actually started at 9:05").
- Reminder about a task left running overnight.
- **Day report** with a timeline, time per task (overlaps not double-counted) and "copy as text".
- **Calendar** – a week view with time blocks on an hour grid and a month view with hours and tasks per day,
  holidays, leave and card due dates. The first day of the week is set in Settings (Monday by default).
- Fast **search** across everything, accent-insensitive (`zolw` finds `żółw`).
- **Recurring tasks** with iCalendar-style rules ("last Saturday of the month", "1st working day", every 2 weeks on Mon & Thu…),
  end after N times or on a date; missed dates are offered for confirmation at startup.
- **Leave / absences** and **public holidays** for 39 countries – Europe, USA, Canada, China, India, Israel,
  Japan, Philippines, Turkey (calculated offline, incl. lunar calendars) – recurring tasks respect them,
  the day report marks them. ⋯ → Public holidays also answers "where is it a day off on this date?".
- **Notepad** (Alt+M) – a floating, resizable window for a quick note without choosing a task first. Notes are
  temporary (gone when you close them) unless you tick **Keep** – then they go to the **Drawer** and are saved with
  your data. A note can be added to a task or a Kanban card, turned into a new task, or popped out into a second
  window to compare two notes side by side.
- **Task templates** (⋯ → Task templates) – ready-made title, ticket, tags and checklist, picked when creating a task.
- **Command palette** (Ctrl+P) – type a few letters to jump to a task, card or note, or run an action
  (pause, finish, new task from a template, views, settings…).
- **Waiting for…** (⏳ in the header) – things you wait for from other people, on tasks and Kanban cards, with an optional
  due date; one list of everything, overdue items in red, a notification on the due date.
- **Trash with undo** – deleted tasks, cards and drawer notes go to ⋯ → Trash for 30 days; right after deleting
  you can click *Undo* (or press Ctrl+Z).
- **Notifications** (Settings) – new scheduled tasks, card due dates, a task's change date (15 min before and
  at the time) and an optional break reminder, as system notifications while the app is open.

**Knowledge base** (tab 📚)
- Articles in a folder tree with tags, Markdown and attachments; drag & drop, fast search.
- One click from a task, a timeline note, a Kanban card or a resolved blocker – the article links back to its source.
- "Maybe this happened before": similar articles are suggested when you create a new task.
- Import / export as a JSON package or Markdown files (ZIP) – the format shared with the upcoming standalone app
  **Recall** ([kb/FORMAT.md](kb/FORMAT.md)).

**Kanban board**
- 5 states, configurable **stages** inside each state, drag & drop, archive.
- Cards with description, due date, notes with history, links, files.
- **Blockers & challenges** with raised/resolved dates, duration, the stage where they occurred and the resolution.
- **Expectations / key points** checklist with a progress bar.
- Cards and journal tasks linked both ways, with time tracked per card.

**Everywhere**
- **Markdown** in notes, descriptions, blockers and checklists, with a formatting toolbar
  and Ctrl+B / Ctrl+I / Ctrl+K. The renderer is built in and never executes HTML from your text.
- **Languages**: English, Polski, Deutsch, Italiano, Español, Français. Picked from the browser language or chosen manually;
  every text lives in `lang/*.js`.
- **Date & time format** of your choice: `DD.MM.YYYY` (default), `DD/MM/YYYY`, `YYYY-MM-DD`, `MM/DD/YYYY`…,
  24-hour or 12-hour clock – the app's own date picker, independent of the browser language.
- **10 colour themes** (⋯ → Colour theme) including Terminal, root#, Synthwave, Amber and Sepia.
- **Safe with several windows and computers**: one active tab per browser, a folder lock (`data.lock`) against
  a second browser / incognito window / computer, clear conflict resolution and auto-save to the folder.

![Kanban board](docs/screenshots/kanban.png)

| Card with blockers and checklist | Day report |
|---|---|
| ![Card](docs/screenshots/card.png) | ![Day report](docs/screenshots/day.png) |

| Recurring task | Notepad – a kept note and a popped-out one to compare |
|---|---|
| ![Recurring task](docs/screenshots/recurring.png) | ![Notepad](docs/screenshots/notepad.png) |
| **Calendar – week** | **Calendar – month** |
| ![Calendar week](docs/screenshots/calendar.png) | ![Calendar month](docs/screenshots/calendar-month.png) |

## Quick start

1. Download the latest release ZIP (or **Code → Download ZIP**) and unzip it anywhere.
2. Open **`0n0-worklog.html`** in **Microsoft Edge** or **Google Chrome** (double-click is enough).
3. Choose where your data should live (see below). Done.

Keep the `lang/` folder (and `icons/` for the tab icon) next to `0n0-worklog.html`. You can rename the HTML file or move the
folder around: your data stays in the browser.

Want to look around first? Open **⋯ → Import backup from file…** and pick `demo/demo-en.json`
(or `demo-pl.json`). This replaces the current journal, so do it on a fresh start.
Before any import the app saves a copy of the current data (in the folder: `backups/`, otherwise as a downloaded file).

### Install as an app

Open **https://worklog.0n0.pl** in Chrome or Edge and choose **⋯ → Install as an app…** (or the install icon
at the end of the address bar). WorkLog gets its own window without the address bar, a taskbar / Start menu icon,
and starts even without internet (a small service worker keeps the app files – never your data).
Updates arrive automatically the next time you start it online.

Browsers do not allow installing a file opened from disk. Note that the installed app (like the website) keeps
its own data, separate from `0n0-worklog.html` opened from disk – move it with *Export → Import*, or simply point
both to the same journal folder.

## Where your data lives

You choose on first start and can change it later in **⋯ → Settings**:

| Mode | How it works | Good for |
|---|---|---|
| **Browser only** | Everything is stored in the browser (IndexedDB) and survives restarts. Back up with *Export*. | Trying it out; Firefox / Safari |
| **Hybrid** *(recommended)* | Work in the browser; **Save** and auto-save (every 10 min by default) write everything to a folder on disk. | Daily use |
| **Folder** | Changes are auto-saved to the folder (every 5 min by default, or immediately). The folder is locked (`data.lock`, also in Hybrid mode) – a second browser won't write to it while the first one uses it. On a conflict you see what differs, and the discarded version goes to `conflicts/`. | A folder synced by OneDrive / Dropbox / a network share |

The journal folder is plain files you can back up or put in a synced folder:

```
my-journal/
├── data.json            # tasks, cards, board, recurring tasks, absences, kept notes, templates, trash
├── data.previous.json   # previous version (one-step backup)
├── data.lock            # lock: who is using the folder right now
├── conflicts/           # copies of versions discarded in a conflict (importable)
├── backups/             # data from before an import (importable)
│   ├── daily/           #   automatic daily copies, last 14 days
│   └── monthly/         #   automatic monthly copies, last 12 months
├── screenshots/2026-11/ # screenshots
└── files/2026-11/       # other attachments
```

Within one browser the app works in a single tab – another tab shows “Use here”. Folders from versions
before 0.9.3 (`dane.json`, `zrzuty/`…) are renamed automatically on first access; this conversion
is available until 0.11.x.

## Browser support

| Browser | Support |
|---|---|
| Edge, Chrome, Opera, Vivaldi (desktop) | Full, including saving to a folder (File System Access API) |
| Firefox, Safari | *Browser only* mode with export/import to a `.json` file |

Data is kept per browser (and per profile). Edge and Chrome do not share it, and a private / incognito
window starts with empty storage – pick the same folder there and the folder lock will warn you.

## Privacy

The app makes **no network requests**: no analytics, no CDN, no fonts from the web.
Everything is in `0n0-worklog.html` + `lang/*.js`, so you can read all of it. A Content-Security-Policy
in the page blocks any connection to the outside, so even content that tried to smuggle in a script could not send
your data anywhere. The installed app adds `sw.js` and `manifest.webmanifest`, which only cache the app's own files.

## Keyboard shortcuts

| Key | Action |
|---|---|
| `Alt+N` | New task |
| `Alt+M` | Notepad (open / back to it); `Esc` inside minimizes it |
| `Ctrl+P` | Command palette |
| `Ctrl+Z` | Undo the last delete (outside text fields) |
| `/` | Search |
| `Ctrl+V` | Paste a screenshot into a note |
| `Ctrl+Enter` | Add note |
| `Ctrl+Shift+Enter` | Add note and pause the task (or resume it, when paused) |
| `Ctrl+S` | Save to folder |
| `Ctrl+B` / `Ctrl+I` / `Ctrl+K` | Bold / italic / link |

## Themes

| Terminal | Synthwave |
|---|---|
| ![Terminal](docs/screenshots/theme-terminal.png) | ![Synthwave](docs/screenshots/theme-synthwave.png) |
| **Default dark** | **Sepia** |
| ![Dark](docs/screenshots/theme-dark.png) | ![Sepia](docs/screenshots/theme-sepia.png) |

Every theme is one block of CSS variables in `0n0-worklog.html` (`[data-theme="…"]`), so adding one is easy.

## Adding a language

Available: English, Polski, Deutsch, Italiano, Español, Français.

1. Copy `lang/en.js` to e.g. `lang/pt.js` and change `WORKLOG_LANG.en` to `WORKLOG_LANG.pt` (plus `_name`, `_locale`).
2. Translate the values. Keep the keys and `{placeholders}` as they are (`|` separates plural / weekday forms).
3. Add `<script src="lang/pt.js"></script>` next to the other language scripts in `0n0-worklog.html`.
4. Add `'lang/pt.js'` to the `FILES` list in `sw.js`, so the installed app has it offline.

Pull requests with new languages are welcome.

## Development

There is no build step and there are no dependencies: edit the HTML / JS and reload the page.
The code is plain JavaScript inside `0n0-worklog.html`.

## How it was made

0n0 WorkLog was built with the help of AI (Claude Code). The idea, requirements, design decisions
and testing are by [@0jarek](https://github.com/0jarek). Found a bug? Please [open an issue](../../issues).

## License

[MIT](LICENSE) © [0jarek](https://github.com/0jarek)
