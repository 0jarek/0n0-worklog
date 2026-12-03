/* 0n0 KB core – knowledge base model shared by 0n0 WorkLog ("Baza wiedzy" tab) and the standalone Recall app.
   Pure JavaScript: no DOM, no network, no dependencies. Works in the browser (window.WLKB) and in Node (module.exports).
   Exchange formats are described in kb/FORMAT.md – keep them backwards compatible.

   Data:  kb = { folders: [Folder], articles: [Article] }
     Folder  = { id, name, parent: folderId | null, order }
     Article = { id, title, folder: folderId | null, tags: [string], body: markdown, files: [fileId],
                 source: null | { app, kind, id, title }, created, modified }   (times: 'YYYY-MM-DD HH:mm:ss', local)
*/
(function (root) {
  'use strict';
  const FORMAT = '0n0-kb', VERSION = 1;
  const pad = n => String(n).padStart(2, '0');
  const now = () => { const d = new Date(); return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()) + ' ' + pad(d.getHours()) + ':' + pad(d.getMinutes()) + ':' + pad(d.getSeconds()); };
  const uid = p => p + Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
  const str = (v, max) => String(v == null ? '' : v).slice(0, max || 100000);
  const isTime = v => typeof v === 'string' && /^\d{4}-\d\d-\d\d[ T]\d\d:\d\d(:\d\d)?/.test(v);
  const time = v => (isTime(v) ? (v.replace('T', ' ') + ':00').slice(0, 19) : '');

  /* ---------- normalizacja (dane z pliku traktujemy jako niezaufane) ---------- */
  function normalize(kb) {
    kb = kb && typeof kb === 'object' ? kb : {};
    const folders = [], fids = new Set();
    for (const f of Array.isArray(kb.folders) ? kb.folders : []) {
      if (!f || typeof f !== 'object') continue;
      const id = str(f.id, 80) || uid('F');
      if (fids.has(id)) continue;
      fids.add(id);
      folders.push({ id, name: str(f.name, 200).trim() || '—', parent: f.parent == null ? null : str(f.parent, 80), order: Number.isFinite(+f.order) ? +f.order : folders.length });
    }
    for (const f of folders) if (f.parent !== null && (!fids.has(f.parent) || f.parent === f.id)) f.parent = null;
    // pętle w drzewie (A→B→A) – przerwij, przenosząc do korzenia
    const byId = new Map(folders.map(f => [f.id, f]));
    for (const f of folders) {
      const seen = new Set([f.id]); let p = f.parent;
      while (p !== null) { if (seen.has(p)) { f.parent = null; break; } seen.add(p); p = (byId.get(p) || { parent: null }).parent; }
    }
    const articles = [], aids = new Set();
    for (const a of Array.isArray(kb.articles) ? kb.articles : []) {
      if (!a || typeof a !== 'object') continue;
      const id = str(a.id, 80) || uid('A');
      if (aids.has(id)) continue;
      aids.add(id);
      const created = time(a.created) || now();
      const src = a.source && typeof a.source === 'object' ? { app: str(a.source.app, 40), kind: str(a.source.kind, 20), id: str(a.source.id, 80), title: str(a.source.title, 300) } : null;
      articles.push({
        id, title: str(a.title, 300).trim() || '—', folder: a.folder != null && fids.has(String(a.folder)) ? String(a.folder) : null,
        tags: (Array.isArray(a.tags) ? a.tags : []).map(x => str(x, 60).trim()).filter(Boolean).slice(0, 30),
        body: str(a.body, 500000), files: (Array.isArray(a.files) ? a.files : []).map(x => str(x, 80)).filter(Boolean),
        source: src && src.id ? src : null, created, modified: time(a.modified) || created
      });
    }
    return { folders, articles };
  }

  /* ---------- drzewo katalogów ---------- */
  const folder = (kb, id) => kb.folders.find(f => f.id === id) || null;
  function children(kb, parent) {
    return kb.folders.filter(f => f.parent === (parent == null ? null : parent))
      .sort((a, b) => a.order - b.order || a.name.localeCompare(b.name, undefined, { sensitivity: 'base' }));
  }
  function path(kb, id) { const out = []; let f = folder(kb, id), n = 0; while (f && n++ < 100) { out.unshift(f); f = folder(kb, f.parent); } return out; }
  const pathText = (kb, id, sep) => path(kb, id).map(f => f.name).join(sep || ' / ');
  function descendants(kb, id) {
    const out = new Set([id]); let grew = true;
    while (grew) { grew = false; for (const f of kb.folders) if (f.parent !== null && out.has(f.parent) && !out.has(f.id)) { out.add(f.id); grew = true; } }
    return out;
  }
  function articlesIn(kb, id, deep) {
    if (id === undefined) return kb.articles.slice();
    if (id === null) return kb.articles.filter(a => a.folder === null);
    const set = deep ? descendants(kb, id) : new Set([id]);
    return kb.articles.filter(a => a.folder !== null && set.has(a.folder));
  }
  function addFolder(kb, name, parent) {
    const sib = children(kb, parent);
    const f = { id: uid('F'), name: str(name, 200).trim() || '—', parent: parent || null, order: sib.length ? sib[sib.length - 1].order + 1 : 0 };
    kb.folders.push(f); return f;
  }
  const canMove = (kb, id, parent) => parent === null || (parent !== id && !descendants(kb, id).has(parent));
  function moveFolder(kb, id, parent) { const f = folder(kb, id); if (!f || !canMove(kb, id, parent)) return false; f.parent = parent; return true; }
  // usuwa katalog; podkatalogi i artykuły przechodzą piętro wyżej
  function removeFolder(kb, id) {
    const f = folder(kb, id); if (!f) return;
    for (const c of kb.folders) if (c.parent === id) c.parent = f.parent;
    for (const a of kb.articles) if (a.folder === id) a.folder = f.parent;
    kb.folders = kb.folders.filter(x => x !== f);
  }
  // znajduje albo tworzy ścieżkę katalogów po nazwach (np. ['Infra', 'Bazy danych'])
  function ensurePath(kb, names) {
    let parent = null;
    for (const raw of names) {
      const name = str(raw, 200).trim(); if (!name) continue;
      const hit = children(kb, parent).find(f => f.name.toLowerCase() === name.toLowerCase());
      parent = (hit || addFolder(kb, name, parent)).id;
    }
    return parent;
  }

  /* ---------- wyszukiwanie ---------- */
  const defNorm = s => String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ł/g, 'l');
  const tokens = (s, norm) => (norm || defNorm)(s).split(/[^a-z0-9_#.\-]+/i).filter(Boolean);
  // wszystkie słowa zapytania muszą wystąpić; wyżej: tytuł, potem tagi, potem treść
  function search(kb, query, norm, list) {
    norm = norm || defNorm;
    const q = tokens(query, norm); if (!q.length) return [];
    const out = [];
    for (const a of list || kb.articles) {
      const ti = norm(a.title), tg = norm(a.tags.join(' ')), bd = norm(a.body), fp = norm(pathText(kb, a.folder));
      let score = 0, all = true;
      for (const w of q) {
        const s = (ti.includes(w) ? 6 : 0) + (tg.includes(w) ? 4 : 0) + (fp.includes(w) ? 2 : 0) + (bd.includes(w) ? 1 : 0);
        if (!s) { all = false; break; }
        score += s;
      }
      if (all) out.push({ a, score });
    }
    return out.sort((x, y) => y.score - x.score || y.a.modified.localeCompare(x.a.modified)).map(x => x.a);
  }
  // „to już było” – artykuły podobne do tekstu (np. tytułu nowego zadania)
  const STOP = new Set('the and for with from that this not are was but you your our dla nie jak ale lub oraz jest sie się przy pod nad bez aby czy der die das und mit von ist ein eine les des une pour avec del los las con por una per che non'.split(' '));
  function similar(kb, text, norm, n) {
    norm = norm || defNorm;
    const q = new Set(tokens(text, norm).filter(w => w.length > 2 && !STOP.has(w)));
    if (!q.size) return [];
    const out = [];
    for (const a of kb.articles) {
      const ws = new Set(tokens(a.title + ' ' + a.tags.join(' '), norm)), bd = norm(a.body);
      let hit = 0, score = 0;
      for (const w of q) {
        const inHead = ws.has(w) || [...ws].some(x => x.length > 4 && w.length > 4 && (x.startsWith(w.slice(0, 5)) || w.startsWith(x.slice(0, 5))));
        if (inHead) { hit++; score += 3; } else if (bd.includes(w)) { hit++; score += 1; }
      }
      if (hit && score >= 3 && hit / q.size >= 0.34) out.push({ a, score });
    }
    return out.sort((x, y) => y.score - x.score).slice(0, n || 3).map(x => x.a);
  }

  /* ---------- Markdown z nagłówkiem (front matter) ---------- */
  const yq = v => '"' + String(v).replace(/\\/g, '\\\\').replace(/"/g, '\\"').replace(/\n/g, ' ') + '"';
  function toMarkdown(kb, a, fileNames) {
    const L = ['---', 'id: ' + a.id, 'title: ' + yq(a.title)];
    const fp = path(kb, a.folder).map(f => f.name);
    if (fp.length) L.push('folder: ' + yq(fp.join('/')));
    if (a.tags.length) L.push('tags: [' + a.tags.map(yq).join(', ') + ']');
    L.push('created: ' + a.created, 'modified: ' + a.modified);
    if (a.source) L.push('source: ' + yq([a.source.app, a.source.kind, a.source.id].join(':')), 'source_title: ' + yq(a.source.title));
    if (fileNames && fileNames.length) L.push('files: [' + fileNames.map(yq).join(', ') + ']');
    L.push('---', '', a.body.replace(/\s+$/, ''), '');
    return L.join('\n');
  }
  function unq(v) {
    v = String(v).trim();
    if (/^".*"$/.test(v)) return v.slice(1, -1).replace(/\\"/g, '"').replace(/\\\\/g, '\\');
    if (/^'.*'$/.test(v)) return v.slice(1, -1).replace(/''/g, "'");
    return v;
  }
  function list(v) {
    v = String(v).trim();
    if (/^\[.*\]$/.test(v)) return (v.slice(1, -1).match(/"(?:[^"\\]|\\.)*"|'[^']*'|[^,]+/g) || []).map(unq).map(s => s.trim()).filter(Boolean);
    return v ? v.split(',').map(unq).map(s => s.trim()).filter(Boolean) : [];
  }
  // plik .md (z nagłówkiem albo bez) → artykuł; folderPath = tablica nazw katalogów
  function fromMarkdown(text, fileName, dirPath) {
    text = String(text || '').replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n');
    const meta = {}; let body = text;
    const m = /^---\n([\s\S]*?)\n---\n?/.exec(text);
    if (m) {
      body = text.slice(m[0].length);
      let key = null;
      for (const line of m[1].split('\n')) {
        const kv = /^([A-Za-z_][\w-]*):\s*(.*)$/.exec(line);
        if (kv) { key = kv[1].toLowerCase(); meta[key] = kv[2]; }
        else if (key && /^\s*-\s+/.test(line)) meta[key] = (Array.isArray(meta[key]) ? meta[key] : list(meta[key] || '')).concat(unq(line.replace(/^\s*-\s+/, '')));
      }
    }
    body = body.replace(/^\n+/, '');
    let title = meta.title ? unq(meta.title) : '';
    if (!title) { const h = /^#\s+(.+)$/m.exec(body); title = h ? h[1].trim() : String(fileName || '').replace(/\.(md|markdown|txt)$/i, '') || '—'; }
    const folderPath = meta.folder ? unq(meta.folder).split('/').map(s => s.trim()).filter(Boolean) : (dirPath || []);
    const src = meta.source ? unq(meta.source).split(':') : null;
    return {
      id: meta.id ? unq(meta.id) : '', title, folderPath,
      tags: Array.isArray(meta.tags) ? meta.tags : list(meta.tags || ''),
      created: time(unq(meta.created || '')), modified: time(unq(meta.modified || '')),
      source: src && src.length >= 3 ? { app: src[0], kind: src[1], id: src.slice(2).join(':'), title: unq(meta.source_title || '') } : null,
      fileNames: Array.isArray(meta.files) ? meta.files : list(meta.files || ''), body
    };
  }
  const slug = s => (defNorm(s).replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 60) || 'article');
  const safeName = s => String(s || '').replace(/[\\/:*?"<>|\x00-\x1f]+/g, '_').replace(/^\.+/, '_').trim().slice(0, 80) || '_';

  /* ---------- pakiet JSON (wymiana WorkLog ⇄ Recall) ---------- */
  // files: [{ id, name, type, size, data: 'data:…;base64,…' }] – dołączone przez aplikację
  function pack(kb, files, app) {
    return { format: FORMAT, version: VERSION, app: str(app, 60), exported: new Date().toISOString(), folders: kb.folders, articles: kb.articles, files: files || [] };
  }
  function unpack(obj) {
    if (!obj || obj.format !== FORMAT || !(+obj.version >= 1)) throw new Error('not-kb');
    const kb = normalize(obj);
    const files = (Array.isArray(obj.files) ? obj.files : []).filter(f => f && typeof f.id === 'string' && typeof f.data === 'string' && /^data:[^,]*;base64,/.test(f.data))
      .map(f => ({ id: str(f.id, 80), name: str(f.name, 200) || 'file', type: str(f.type, 100), size: +f.size || 0, data: f.data }));
    return { kb, files, newer: +obj.version > VERSION };
  }
  /* scalenie przychodzącej bazy z istniejącą:
     katalogi dopasowane po ścieżce nazw (tworzone, gdy ich brak); artykuły po id –
     nowszy (modified) wygrywa, starszy jest pomijany; nowe są dodawane. Zwraca statystykę. */
  function merge(kb, inc) {
    const map = new Map(); // id katalogu przychodzącego → id lokalnego
    const walk = parent => { for (const f of children(inc, parent)) { const names = path(inc, f.id).map(x => x.name); map.set(f.id, ensurePath(kb, names)); walk(f.id); } };
    walk(null);
    const st = { added: 0, updated: 0, skipped: 0, folders: kb.folders.length };
    for (const a0 of inc.articles) {
      const a = Object.assign({}, a0, { tags: a0.tags.slice(), files: a0.files.slice(), folder: a0.folder ? map.get(a0.folder) || null : null });
      const i = kb.articles.findIndex(x => x.id === a.id);
      if (i < 0) { kb.articles.push(a); st.added++; }
      else if (a.modified > kb.articles[i].modified) { kb.articles[i] = a; st.updated++; }
      else st.skipped++;
    }
    st.folders = kb.folders.length - (st.folders);
    return st;
  }

  /* ---------- ZIP (zapis bez kompresji, odczyt: bez kompresji i deflate przez DecompressionStream) ---------- */
  const CRC = (() => { const t = new Uint32Array(256); for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; })();
  const crc32 = u8 => { let c = 0xFFFFFFFF; for (let i = 0; i < u8.length; i++) c = CRC[(c ^ u8[i]) & 0xFF] ^ (c >>> 8); return (c ^ 0xFFFFFFFF) >>> 0; };
  const enc = s => new TextEncoder().encode(s);
  function zip(entries) { // [{ name, data: Uint8Array | string }]
    const parts = [], central = []; let off = 0;
    const d = new Date(), dt = ((d.getHours() << 11) | (d.getMinutes() << 5) | (d.getSeconds() >> 1)) & 0xFFFF, dd = (((d.getFullYear() - 1980) << 9) | ((d.getMonth() + 1) << 5) | d.getDate()) & 0xFFFF;
    for (const e of entries) {
      const name = enc(e.name), data = typeof e.data === 'string' ? enc(e.data) : e.data, crc = crc32(data);
      const h = new DataView(new ArrayBuffer(30));
      h.setUint32(0, 0x04034b50, true); h.setUint16(4, 20, true); h.setUint16(6, 0x0800, true); h.setUint16(8, 0, true);
      h.setUint16(10, dt, true); h.setUint16(12, dd, true); h.setUint32(14, crc, true); h.setUint32(18, data.length, true); h.setUint32(22, data.length, true);
      h.setUint16(26, name.length, true); h.setUint16(28, 0, true);
      parts.push(new Uint8Array(h.buffer), name, data);
      const c = new DataView(new ArrayBuffer(46));
      c.setUint32(0, 0x02014b50, true); c.setUint16(4, 20, true); c.setUint16(6, 20, true); c.setUint16(8, 0x0800, true); c.setUint16(10, 0, true);
      c.setUint16(12, dt, true); c.setUint16(14, dd, true); c.setUint32(16, crc, true); c.setUint32(20, data.length, true); c.setUint32(24, data.length, true);
      c.setUint16(28, name.length, true); c.setUint32(42, off, true);
      central.push(new Uint8Array(c.buffer), name);
      off += 30 + name.length + data.length;
    }
    const csize = central.reduce((s, p) => s + p.length, 0), end = new DataView(new ArrayBuffer(22));
    end.setUint32(0, 0x06054b50, true); end.setUint16(8, entries.length, true); end.setUint16(10, entries.length, true); end.setUint32(12, csize, true); end.setUint32(16, off, true);
    const all = parts.concat(central, [new Uint8Array(end.buffer)]), out = new Uint8Array(all.reduce((s, p) => s + p.length, 0));
    let o = 0; for (const p of all) { out.set(p, o); o += p.length; }
    return out;
  }
  async function unzip(u8) {
    const dv = new DataView(u8.buffer, u8.byteOffset, u8.byteLength);
    let e = -1; for (let i = u8.length - 22; i >= Math.max(0, u8.length - 65557); i--) if (dv.getUint32(i, true) === 0x06054b50) { e = i; break; }
    if (e < 0) throw new Error('not-zip');
    const n = dv.getUint16(e + 10, true); let p = dv.getUint32(e + 16, true);
    const out = [], dec = new TextDecoder();
    for (let k = 0; k < n && p + 46 <= u8.length; k++) {
      if (dv.getUint32(p, true) !== 0x02014b50) break;
      const method = dv.getUint16(p + 10, true), csz = dv.getUint32(p + 20, true), nl = dv.getUint16(p + 28, true), xl = dv.getUint16(p + 30, true), cl = dv.getUint16(p + 32, true), lo = dv.getUint32(p + 42, true);
      const name = dec.decode(u8.subarray(p + 46, p + 46 + nl));
      p += 46 + nl + xl + cl;
      if (name.endsWith('/')) continue;
      const start = lo + 30 + dv.getUint16(lo + 26, true) + dv.getUint16(lo + 28, true), raw = u8.subarray(start, start + csz);
      let data;
      if (method === 0) data = raw.slice();
      else if (method === 8 && typeof DecompressionStream !== 'undefined') data = new Uint8Array(await new Response(new Blob([raw]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).arrayBuffer());
      else continue;
      out.push({ name, data });
    }
    return out;
  }

  const API = { FORMAT, VERSION, now, uid, normalize, folder, children, path, pathText, descendants, articlesIn, addFolder, canMove, moveFolder, removeFolder, ensurePath,
    norm: defNorm, search, similar, toMarkdown, fromMarkdown, slug, safeName, pack, unpack, merge, zip, unzip, crc32 };
  if (typeof module !== 'undefined' && module.exports) module.exports = API;
  root.WLKB = API;
})(typeof window !== 'undefined' ? window : globalThis);
