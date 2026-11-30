# Changelog – 0n0 WorkLog

[Polski](CHANGELOG.pl.md)

Versions 0.x are beta: the data format and interface may still change
(data from older versions is migrated automatically).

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
