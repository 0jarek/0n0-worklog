# Changelog – 0n0 WorkLog

[Polski](CHANGELOG.pl.md)

Versions 0.x are beta: the data format and interface may still change
(data from older versions is migrated automatically).

## 0.10.7 – 2026-12-04
- **New task "started earlier"** – when you add a task while or after working on it: tick "started earlier" and set when
  the work began – time is counted from then (the task gets that start and creation time). "Already finished at" saves
  the task as done straight away with the given time worked (without pausing other tasks). A hint shows how much time
  will be counted; a future date or an end before the start is refused.

## 0.10.6 – 2026-12-03
Knowledge base with a folder tree, "Waiting for…", the "Add note ▾" menu, clickable ☐ task lists with the time recorded on the
timeline. (Test builds were numbered 0.10.5-nightly.N – 0.10.5 was not released on its own.)

- **PWA fix**: the app installed from worklog.0n0.pl also covered worklog.0n0.pl/night – it opened the test version in its
  window and reported an "update". Each version is now a separate app (scope: `0n0-worklog.html` only). If the app window
  still shows the night version, close it and open it again.

### 0.10.5-nightly.5 – 2026-12-03
- **📚 Knowledge base** – a new tab: articles in a **folder tree** (subfolders, drag & drop of folders and articles,
  renaming, deleting a folder moves its content one level up), tags, Markdown content (clickable ☐ too), attachments
  (button, drag & drop, Ctrl+V), fast accent-insensitive search, trash with undo.
- **Straight from your work**: the "📚 To knowledge base" button on a task (description + notes + attachments), on a Kanban
  card (description, resolved blockers, notes) and on a resolved blocker (problem + solution), and 📚 on a timeline note.
  The article remembers its source (a link to the task / card), and the task and card show "In the knowledge base: …".
- **"Maybe this happened before"** – when you create a new task, similar knowledge base articles are suggested.
- **Import / export** in the format shared with the upcoming standalone **Recall** app: a JSON package (with attachments)
  or Markdown in a ZIP (plain .md files in folders), the whole base or the current folder only. Import adds articles –
  new ones are added, existing ones only updated by a newer version. Format: `kb/FORMAT.md`, shared code: `kb/kb-core.js`.
- The knowledge base is in the command palette (Ctrl+P) and is saved with the journal (`data.json`, key `kb`).
- A file saved by an older version (without the knowledge base and "Waiting for") no longer wipes that data on load –
  important because worklog.0n0.pl and worklog.0n0.pl/night share the same data.
- In a narrower window the header becomes compact (narrower tabs, notepad icon only) instead of wrapping to two lines.

### 0.10.5-nightly.4 – 2026-12-03
- **⏳ Waiting for…** – things you are waiting for (e.g. "Smith – approval of the migration window") on a task and on
  a Kanban card: from whom, what, an optional due date. Each row shows how long you have been waiting and how long until
  the due date (overdue in red). **✓ Received** moves it to a collapsed "Received" list, from where it can be restored.
  Adding, receiving and restoring leave an entry on the task timeline / in the card history.
- **⏳ n** button in the header (red when something is overdue) and ⋯ → Waiting for… – one list from all tasks and cards,
  grouped: overdue / today / with a due date / no due date; tick off, change the date, jump to the task or card.
- ⏳ n badge in the task list and on Kanban cards, search also by "who / what", a notification on the due date and when
  overdue (if notifications are on), an entry in the command palette (Ctrl+P).

### 0.10.5-nightly.3 – 2026-12-03
- **"Add note ▾" button** instead of the changing "Pause with note" label from nightly.2: it adds just the note by default,
  and the ▾ arrow opens **Add and pause** (task running), **Add and resume** / **Add and start** (paused / not started yet)
  and **Add and finish**. The "❚❚ Pause" button at the top looks as before.
  Shortcut **Ctrl+Shift+Enter** = note + pause, or note + resume when the task is paused.
- **Ticking an item records the time (change log / runbook)**: clicking ☐ in a task description adds
  "✓ Ticked: database backup" with the time to the timeline, unticking adds "☐ Unticked: …". In a Kanban card
  description the entry goes to the card history. A mistake (clicking back within 2 minutes) simply removes the entry.

### 0.10.5-nightly.2 – 2026-12-03
- **"Pause with note"**: when the note box contains text or an attachment, the "❚❚ Pause" button turns into
  "❚❚ Pause with note" – so it is clear the note is saved together with the pause (it already worked like that, but it
  wasn't visible). New shortcut **Ctrl+Shift+Enter** – adds the note and pauses the task right away (when the task is not
  running, it just adds the note).

### 0.10.5-nightly.1 – 2026-12-03
- **Task lists `- [ ]` can be ticked with a click.** The ☐ box in formatted text (task description, card description,
  timeline notes, card notes, day report) turns into ☑ and back when clicked – the change is saved straight into the
  text (`- [ ]` ↔ `- [x]`) without opening the editor. Works from the keyboard too (Tab, then Space or Enter).

## 0.10.4 – 2026-12-01
Fix: the note box draft and "different event time" are kept per task.

### 0.10.4-nightly.1 – 2026-12-01
- **Fix: the note box under the timeline is now separate for every task.** Its text, pasted screenshots and the
  "different event time" option used to stay when switching to another task – so a note or a Start/Pause could be
  recorded in the wrong task or with an old time. Each task now keeps its own draft (also across reloads); switching
  back brings it back. A draft from older versions goes to the task that was selected.
- "Different event time" is now explained: when ticked, the note box gets an amber frame and a line says
  "The next action (note, Start/Resume, Pause, Finish) will be recorded at 09:05, not now". After the action the option
  switches itself off, as before.

## 0.10.3 – 2026-12-01
Trash with undo, notifications, week/month calendar, command palette, task templates and automatic folder backups.

### 0.10.3-nightly.1 – 2026-11-30 · trash, notifications, calendar, command palette, templates, automatic backups
- **Trash with undo**: deleting a task, a Kanban card or a drawer note no longer asks for confirmation – it moves the item
  to ⋯ → **Trash** for 30 days and shows an **Undo** bar (also **Ctrl+Z** outside text fields). Restoring a card links it
  back to its tasks. Attachments are removed only when the trash is emptied (and only if nothing else uses them).
- **Notifications** (Settings → Notifications, per device): new scheduled tasks (and missed ones to confirm), Kanban card
  due today / overdue, a task's change date 15 minutes before and at the time, optional break reminder after 1–3 h of
  continuous work. Each notification is shown once; clicking it opens the task or card. A *Send a test* button checks it.
- **Calendar** tab: **week** view (time blocks on an hour grid, parallel tasks side by side, "now" line, holidays, leave
  and card due dates in the day header) and **month** view (hours per day, top tasks, totals for the month).
  Click a block to open the task, a day to open its day report.
- **First day of the week** in Settings (Monday by default, or Sunday / Saturday) – used by the calendar and date pickers.
- **Command palette** (**Ctrl+P**): jump to any task, card or drawer note, or run an action – pause / finish / resume,
  new task (also from a template), notepad, views, new card, settings, export…
- **Task templates** (⋯ → Task templates): title (with {date} etc.), ticket, tags and description / checklist; pick one in
  the new task dialog, from the palette, or save the current task as a template (checked items are reset).
- **Automatic backups** in the journal folder: on the first save of each day and month the previous `data.json` is copied
  to `backups/daily/` (last 14) and `backups/monthly/` (last 12).
- Header: the running-task chip shrinks instead of pushing the menu to a second line.

### Docs (after 0.10.1)
- Help (⋯ → Help) describes the Notepad; README: Notepad screenshot, Alt+M shortcut, all screenshots retaken.

## 0.10.1 – 2026-11-30
**Notepad** with temporary notes and a Drawer for kept ones. Also includes everything from 0.10.0 (install as an app,
new icon, Content-Security-Policy, backup before import, safe links and attachments) – 0.10.0 was replaced by this
release on the same day.

### 0.10.1-nightly.1 – 2026-11-30 · Notepad
- **Notepad** (📝 button in the header, **Alt+M**): a floating window you can move and resize, for a quick note
  without choosing a task first. Optional title, several notes as tabs, position and size remembered.
- Every note is **temporary**: it lives in this browser tab (survives a reload) until you close it – it is never
  written to the journal folder. Tick **📌 Keep** to put it into the **Drawer** (⋯ → Drawer): kept notes are saved
  with your data (`notes` in `data.json`), searchable, and can be reopened any time.
- From a note: **➜ Task** (added to a task's timeline), **➜ Card** (added to a Kanban card), **✚** (new task with the
  note's title and text), **⧉** pop out into a second window to compare two notes side by side, ↩ to put it back.
- Esc minimizes the notepad, Alt+M brings it back with the cursor in the text.

## 0.10.0 – 2026-11-30 (replaced by 0.10.1)
Install as an app, new icon and a security hardening round (prompted by an external code review).
Highlights: **install as an app** with offline start · **new icon** · **Content-Security-Policy** (no connections
to the outside) · **backup before import** · **safe links to files / network shares** (copied, not opened) ·
**safe attachment opening** · validation of imported data. Details per test build below.

### 0.9.9-nightly.3 – 2026-11-30 · security hardening, part 2 + app install
- **Install as an app** (⋯ → *Install as an app…*): from https://worklog.0n0.pl in Chrome / Edge WorkLog gets its own
  window, a taskbar icon and starts offline (`manifest.webmanifest` + `sw.js`, which caches only the app files;
  network first, so updates arrive on the next online start). Opening the app again focuses the existing window.
  For a file opened from disk the menu item explains how to install from the website.
- **New icon and favicon**: a stopwatch whose ring is split into work sessions (work · pause · current) with a check mark,
  on a tile divided into two halves – work and life.
- **Content-Security-Policy**: the page may not connect anywhere (`connect-src 'none'`), load images from outside,
  submit forms or embed plugins – even injected content could not send data out. Attachments (PDF, text, images)
  still open in a tab.
- **Backup before import**: before an import replaces the data, the current data is saved – with a connected folder to
  `backups/before-import-YYYY-MM-DD_HHMMSS.json` (unsaved attachments embedded), otherwise as a downloaded file with
  all attachments. The same happens when loading another folder while there are unsaved changes. An invalid file is
  rejected before anything is changed.

### 0.9.9-nightly.2 – 2026-11-30
- Fix: a `file://` link with invalid percent-encoding (e.g. `%ZZ`) no longer breaks rendering of the note –
  the path is kept as typed (reported in an external code review).

### 0.9.9-nightly.1 – 2026-11-30 · security hardening, part 1
- **Links to files and network shares** (`\\server\share`, `C:\…`, `file://`) are no longer opened – clicking copies
  the path to the clipboard ("paste it into File Explorer"). Opening such a link could make Windows connect to a foreign
  server and expose the NTLM hash. Web links (http/https/mailto) work as before.
- Kanban card links now go through the same safe link builder (a `javascript:` address from imported data is not a link).
- **Attachments**: only PDF, plain text and raster images (PNG, JPEG, GIF, WebP, BMP, AVIF) open in a browser tab;
  everything else – including SVG and HTML, which can contain scripts – is downloaded.
- **Imported data**: attachment paths are accepted only as `screenshots/YYYY-MM/…` or `files/YYYY-MM/…`
  (anything else gets a new safe path); absence entries are validated; a missing translation key coming from data
  is always shown as plain text (fixes an HTML injection via the absence type).

## 0.9.8 – 2026-11-30
- **Fix: changing the language now translates the Kanban board and system entries.** Default column and stage names
  are stored as neutral identifiers (`@col3`, `@s3.1`) and shown in the current language; your own names stay as typed.
  Existing data is converted automatically (names matching the defaults in any of the 6 languages).
- System entries – card history ("Created in state…", "State: A → B", blockers), the stage recorded with a blocker
  and automatic timeline notes ("Automatic pause…", forgotten pause, start of absence) – are stored as text key + data
  and rendered in the current language; older entries are recognised and translated too.
- Screenshots retaken with a connected folder (no "choose a folder" banner).

## 0.9.7 – 2026-11-30
- Colour themes moved out of Settings into their own menu item (⋯ → **Colour theme…**, live preview,
  Cancel/Esc restores the previous one) – the Settings dialog is shorter and easier to read.

## 0.9.6 – 2026-11-30
- **Auto-save to the folder in both modes, with a configurable interval**: "Folder" mode every **5 minutes** by default
  (options: immediately ~2 s, 1–30 min), Hybrid mode every **10 minutes** by default (options: off, 1–30 min).
  The interval counts from the first unsaved change, so continuous work does not postpone it. The button shows
  "Auto-save at 14:25". Also saves when you switch to another tab or app (changes older than a minute).
  The setting lives in the journal file (`data.json` → `settings.autosave`), so it follows the folder to every device.
  Auto-save never overwrites silently: a locked folder or a newer version in the folder pauses it and shows a banner.

## 0.9.4 – 2026-11-30
- **Hybrid mode connects to the folder at startup**, not only on the first save. When the browser needs permission
  again (it asks after every start for files opened from disk), a "Connect to folder" banner appears; connecting
  immediately claims the folder (`data.lock`) or shows that it is in use in another window / incognito / device,
  and loads a newer version saved elsewhere (or asks, if there are local changes). With permission already granted
  this happens automatically. Previously an incognito window could take the folder while the normal window
  had not connected yet.

## 0.9.3 – 2026-11-30
- **English file names in the journal folder** (the app has six languages, so the folder should be neutral):
  `data.json`, `data.previous.json`, `data.lock`, `screenshots/`, `files/`, `conflicts/` (before: `dane.json`,
  `dane.poprzednie.json`, `dane.lock`, `zrzuty/`, `pliki/`, `konflikty/`). An existing folder is converted automatically
  on first access – files are moved, attachment paths rewritten, nothing else changes (no false conflict).
  **Update the app on every device using the folder** – older versions will not find `data.json`.
  Old folder names are supported until 0.11.x; **from 0.12 they will no longer be converted.**
- Data file `format` is now `0n0-worklog` (older `dziennik-zadan` files and backups still load).

## 0.9.2 – 2026-11-30
- New interface languages: **Italiano**, **Español**, **Français** (all ~600 texts; chosen from the browser
  language or in Settings). With these languages the public-holiday calendar defaults to Italy / Spain / France.

## 0.9.1 – 2026-11-30
- The folder lock now also works in **Hybrid** mode (not only "Folder"): while the app has access to the
  folder it holds `dane.lock`, and another session – e.g. a **private / incognito window** or another browser
  profile, which share nothing with normal windows – cannot save into it without explicitly taking it over.
- Picking or loading a folder that is in use asks first ("The folder is already in use") instead of opening it.
- Messages recognise a session from the same browser (same device name) and say "another window or profile
  of this browser (e.g. incognito)".

## 0.9.0 – 2026-11-30
- **One active tab**: in the same browser the app works in a single tab; another tab shows
  "WorkLog is open in another tab" with **Use here** – the old tab saves its changes and steps aside.
- **Folder lock** in "Folder" mode (`dane.lock`, refreshed every minute, abandoned after 3 minutes):
  a second browser/computer does not write to a folder in use – it shows who uses it and since when,
  keeps changes locally and syncs when the folder is released. "Take over…" for a crashed browser.
  Hybrid mode warns before saving into a folder locked by someone else.
- **Clearer conflicts**: who saved the folder and when, and which tasks/cards are newer on each side;
  you decide, and the discarded version is kept as `konflikty/dane-…json` (importable).
- **Device name** in Settings (default e.g. "Chrome · Windows"), shown in lock and conflict messages;
  `dane.json` records `savedBy`.

## 0.8.0 – 2026-11-30
- **Recurring tasks** (menu ⋯ → Recurring tasks, or "Repeat…" on any task): a template with title
  (variables `{date}` `{day}` `{month}` `{year}` `{week}`), ticket, tags, Kanban card and description/checklist.
  Rule as in iCalendar (RRULE): every N days / weeks (chosen weekdays) / months / years; in a month: day N,
  "3rd Wednesday", "last Saturday", last day, N-th or last working day. Ends never, after N occurrences or on a date.
  Optional time of appearance. Live preview of upcoming dates.
- On the scheduled day the task appears by itself as a normal "to do" task (not started). Dates missed while the
  app was closed are listed at startup – tick which to create (they get the planned date) and which to skip.
  List shows 🔁 with the planned date (red when overdue).
- **Leave and absences** (leave, sick leave, other) – menu ⋯ or "Leave…" in the day report. No recurring tasks
  on those days unless the template says "move to the first day after" or "create anyway (ignore leave)".
  The day report marks such days; work done on them is still counted.
- **Public holidays** for 39 countries – 31 European plus USA, Canada, China, India, Israel, Japan, Philippines
  and Turkey – calculated offline (Easter-based and Orthodox dates, Chinese, Hebrew and Islamic calendars,
  substitute/observed days, Israeli Fri–Sat weekend). Country chosen in Settings; holidays count as days off for recurring tasks and are
  skipped by "working day" rules. Menu ⋯ → Public holidays: yearly list per country and
  "where is it a day off?" for any date.
- Version with a **beta** label next to the logo; menu ⋯ → **About** with version, GitHub link and changelog.
- Fix: a long Kanban card name no longer stretches the select box outside the dialog.
- Data file format version 4 (adds `recurring`, `absences`, `settings`); older files load as before.

## 0.7.0 – 2026-11-30
- **Date and time format** in Settings: date `DD.MM.YYYY` (default), `DD/MM/YYYY`, `DD-MM-YYYY`,
  `YYYY-MM-DD`, `MM/DD/YYYY`; time 24-hour (default) or 12-hour (AM/PM). Applies to the whole interface.
- Own date/time field with a calendar instead of the browser's native one (whose format depended on
  the browser's language, e.g. MM/DD/YYYY with AM/PM): type the date in the chosen format or pick it
  from the calendar (Alt+↓); buttons Now/Today, Clear, OK.

## 0.6.2 – 2026-11-29
- Prepared for GitHub: README (EN/PL) with screenshots, MIT license, demo data
  `demo/demo-en.json` and `demo/demo-pl.json`, `index.html` for GitHub Pages.
- Day report: Polish month name in the heading is no longer capitalised ("Niedziela, 29 listopada 2026").

## 0.6.1 – 2026-11-29
- Tagline moved under the `0n0/worklog_` logo, shortened ("zero install · server · cloud") and
  auto-fitted to the logo width in every theme and language; the top bar keeps its height.

## 0.6.0 – 2026-11-29
- **Colour themes** (Settings, live preview): Default (follows system), Default light, Default dark,
  Terminal, root#, Synthwave, Blue Console, Amber, Arctic, Sepia. Terminal-style themes use a console font,
  glow and subtle CRT scanlines. Colours are CSS variables, so a new theme is a single block.

## 0.5.1 – 2026-11-29
- New name: **0n0 WorkLog** (after the 0n0.pl domain), file `0n0-worklog.html`, logo `0n0/worklog_`.
  Data from previous versions carries over automatically.

## 0.5.0 – 2026-11-29
- **Markdown** in timeline notes, task and card descriptions, card notes, blockers, checklists
  and the day report: bold, italic, strikethrough, inline code and code blocks, headings, lists (nested,
  numbered, task lists `- [ ]`), quotes, links `[text](url)`, horizontal rules, simple tables.
- Formatting toolbar above text fields and Ctrl+B / Ctrl+I / Ctrl+K shortcuts.
- Task and card descriptions shown formatted; click to edit.
- Search results highlighted inside formatted text too.
- Built-in renderer without external libraries (works offline); HTML typed into text is never executed.

## 0.4.0 – 2026-11-29
- New name: **WorkLog Zero**, file `WorkLogZero.html`.
- **Languages**: Polish, English, German. All texts in separate `lang/*.js` files.
  Language picked from the browser or set manually in Settings.
- **Storage modes** chosen on first start (and in Settings): browser only / hybrid (save to a folder
  with a button) / folder (every change auto-saved, detection of newer versions in the folder and
  conflicts between computers).
- "Choose folder…" on first save: pick a new folder or an existing journal.
- Kanban: **blockers & challenges** (editable raised/resolved dates, duration, stage where it occurred,
  resolution, history on the card), "blocked only" filter.
- Kanban: **expectations / key points** checklist with a progress bar.
- In a task: number of open blockers next to the linked card.
- Backup reminder in "browser only" mode.

## 0.3.0 – 2026-11-29
- **Kanban** board (5 states, stages within each state, drag & drop, archive).
- Cards: description, due date, notes with change history, links, files, linked journal tasks with preview.
- Tasks and cards linked both ways; change a card's stage from the task.
- Notes accept **any files**, not only images; URLs in text become links.

## 0.2.0 – 2026-11-29
- The app as a single HTML file (no PowerShell, no server), data in the browser + save to a folder.
- Tasks: start / pause / resume / finish with times, several tasks at once (auto-pause),
  links (continuation, consequence, fix, rollback), task chain, change date, ticket number.
- Notes with screenshots (Ctrl+V, file, screen capture with cropping), event editing, "different event time".
- Day report with a timeline and copy as text; accent-insensitive search.

## 0.1.0 – 2026-11-29
- First version: a work journal in PowerShell (WinForms) + an HTML viewer.
