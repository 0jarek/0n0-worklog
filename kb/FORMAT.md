# 0n0 knowledge base – exchange format (`0n0-kb`, version 1)

Shared by **0n0 WorkLog** (tab "Knowledge base") and the standalone **Recall** app.
Both apps use the same core: [`kb-core.js`](kb-core.js) (pure JavaScript, no DOM; browser global `WLKB`, or `require()` in Node).
Anything that reads or writes these formats should go through that file, so both apps stay compatible.

## Data model

```js
kb = {
  folders:  [{ id, name, parent /* folder id | null */, order /* number */ }],
  articles: [{
    id, title,
    folder,            // folder id | null (= "No folder")
    tags: [string],
    body,              // Markdown (the 0n0 dialect: GFM-like, task lists "- [ ]", tables, no raw HTML)
    files: [fileId],   // attachments, stored by the app (WorkLog: IndexedDB / the journal folder)
    source,            // null | { app: '0n0-worklog', kind: 'task' | 'card', id, title } – where the article came from
    created, modified  // 'YYYY-MM-DD HH:mm:ss', local time
  }]
}
```

* The folder tree is a list with `parent` pointers. Loops and missing parents are repaired on load (moved to the root).
* Folder identity **between** apps is the **path of names** (case-insensitive), not the id. Ids are kept but only matter within one app.
* An article's identity is its `id`, and it is kept across export and import.

## 1. JSON package (`*.json`) – complete, with attachments

```json
{
  "format": "0n0-kb",
  "version": 1,
  "app": "0n0 WorkLog 0.10.5",
  "exported": "2026-12-03T10:00:00.000Z",
  "folders": [ … ],
  "articles": [ … ],
  "files": [{ "id": "I…", "name": "screenshot.png", "type": "image/png", "size": 12345, "data": "data:image/png;base64,…" }]
}
```

* A partial export (one folder) contains that folder, its subfolders and its ancestors, so the path is preserved.
* Readers must ignore unknown fields. A file with a higher `version` may be read, but the app should warn the user.

## 2. Markdown (`*.zip` or single `*.md` files) – human readable

```
Infra/
  Bazy danych/
    timeouty-api-pula-polaczen.md
_files/
  Imx15n4oje50d2_screenshot.png
README.txt
```

Each article is one `.md` file with a YAML-like header:

```markdown
---
id: Amx7s61o5pn35ds
title: "Timeouty API – pula połączeń"
folder: "Infra/Bazy danych"
tags: ["postgres", "api"]
created: 2026-11-29 11:40:00
modified: 2026-12-03 10:00:00
source: "0n0-worklog:task:Tmx15ki666rx2a"
source_title: "Incydent: timeouty API po wydaniu 2.14"
files: ["../../_files/Imx15n4oje50d2_screenshot.png"]
---

## Objawy
…
```

* `folder` in the header wins over the file's location in the ZIP. Without it, the directory path is used.
* Without a header: the title is the first `# heading`, or the file name. Tags may also be a YAML block list (`- tag`).
* `files` are paths relative to the `.md` file. Attachment file names start with `<fileId>_`, so the id survives a round trip.
* Reading: stored and deflate ZIP entries (`DecompressionStream('deflate-raw')`). Writing: stored, no compression.

## Import = merge

`WLKB.merge(local, incoming)` merges the incoming base into the local one and never deletes anything:

* Folders are matched by name path and created when missing.
* An article with a new id is **added**.
* An article with an existing id is **updated** only when the incoming `modified` is newer, otherwise it is **skipped**.
* Attachments: the same file id is not stored twice.

## Planned for Recall (not in WorkLog)

A server storage adapter (multi-user, history). The JSON package stays the exchange format between WorkLog and Recall,
in both directions.
