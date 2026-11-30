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
- Fast **search** across everything, accent-insensitive (`zolw` finds `żółw`).
- **Recurring tasks** with iCalendar-style rules ("last Saturday of the month", "1st working day", every 2 weeks on Mon & Thu…),
  end after N times or on a date; missed dates are offered for confirmation at startup.
- **Leave / absences** and **public holidays** for 39 countries – Europe, USA, Canada, China, India, Israel, Japan, Philippines, Turkey (calculated offline) – recurring tasks respect them,
  the day report marks them.

**Kanban board**
- 5 states, configurable **stages** inside each state, drag & drop, archive.
- Cards with description, due date, notes with history, links, files.
- **Blockers & challenges** with raised/resolved dates, duration, the stage where they occurred and the resolution.
- **Expectations / key points** checklist with a progress bar.
- Cards and journal tasks linked both ways, with time tracked per card.

**Everywhere**
- **Markdown** in notes, descriptions, blockers and checklists, with a formatting toolbar
  and Ctrl+B / Ctrl+I / Ctrl+K. The renderer is built in and never executes HTML from your text.
- **Languages**: English, Polski, Deutsch. Picked from the browser language or chosen manually;
  every text lives in `lang/*.js`.
- **10 colour themes** including Terminal, root#, Synthwave, Amber and Sepia.

![Kanban board](docs/screenshots/kanban.png)

| Card with blockers and checklist | Day report |
|---|---|
| ![Card](docs/screenshots/card.png) | ![Day report](docs/screenshots/day.png) |

## Quick start

1. Download the latest release ZIP (or **Code → Download ZIP**) and unzip it anywhere.
2. Open **`0n0-worklog.html`** in **Microsoft Edge** or **Google Chrome** (double-click is enough).
3. Choose where your data should live (see below). Done.

Keep the `lang/` folder next to `0n0-worklog.html`. You can rename the HTML file or move the
folder around: your data stays in the browser.

Want to look around first? Open **⋯ → Import backup from file…** and pick `demo/demo-en.json`
(or `demo-pl.json`). This replaces the current journal, so do it on a fresh start.

## Where your data lives

You choose on first start and can change it later in **⋯ → Settings**:

| Mode | How it works | Good for |
|---|---|---|
| **Browser only** | Everything is stored in the browser (IndexedDB) and survives restarts. Back up with *Export*. | Trying it out; Firefox / Safari |
| **Hybrid** *(recommended)* | Work in the browser, click **Save** to write everything to a folder on disk. | Daily use |
| **Folder** | Every change is auto-saved to the folder. If another computer saved a newer version, you are asked which one to keep. | A folder synced by OneDrive / Dropbox / a network share |

The journal folder is plain files you can back up or put in a synced folder:

```
my-journal/
├── dane.json            # all tasks, cards, board settings
├── dane.poprzednie.json # previous version (one-step backup)
├── zrzuty/2026-11/      # screenshots
└── pliki/2026-11/       # other attachments
```

## Browser support

| Browser | Support |
|---|---|
| Edge, Chrome, Opera, Vivaldi (desktop) | Full, including saving to a folder (File System Access API) |
| Firefox, Safari | *Browser only* mode with export/import to a `.json` file |

Data is kept per browser. Edge and Chrome do not share it.

## Privacy

The app makes **no network requests**: no analytics, no CDN, no fonts from the web.
Everything is in `0n0-worklog.html` + `lang/*.js`, so you can read all of it.

## Keyboard shortcuts

| Key | Action |
|---|---|
| `Alt+N` | New task |
| `/` | Search |
| `Ctrl+V` | Paste a screenshot into a note |
| `Ctrl+Enter` | Add note |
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

1. Copy `lang/en.js` to e.g. `lang/fr.js` and change `WORKLOG_LANG.en` to `WORKLOG_LANG.fr`.
2. Translate the values. Keep the keys and `{placeholders}` as they are.
3. Add `<script src="lang/fr.js"></script>` next to the other language scripts in `0n0-worklog.html`.

Pull requests with new languages are welcome.

## Development

There is no build step and there are no dependencies: edit the HTML / JS and reload the page.
The code is plain JavaScript inside `0n0-worklog.html`.

## How it was made

0n0 WorkLog was built with the help of AI (Claude Code). The idea, requirements, design decisions
and testing are by [@0jarek](https://github.com/0jarek). Found a bug? Please [open an issue](../../issues).

## License

[MIT](LICENSE) © [0jarek](https://github.com/0jarek)
