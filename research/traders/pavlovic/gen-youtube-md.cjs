// Generate research/traders/pavlovic/YOUTUBE-VIDEOS.md from saved channel page HTML + videos-meta.json
const fs = require('fs');
const path = require('path');

const RAW = path.join(__dirname, 'raw');
const OUT = path.join(__dirname, 'YOUTUBE-VIDEOS.md');

const FILES = {
  videos: 'C:/Users/oled/.local/share/opencode/tool-output/tool_255ea6edc00133HyhC3Xr8Fuje',
  shorts: 'C:/Users/oled/.local/share/opencode/tool-output/tool_255ecc363001JJQBpG42GvZ9Hs',
  streams: 'C:/Users/oled/.local/share/opencode/tool-output/tool_255ecc569001iQHGNOI5vgWREM',
};

function extractJsonAfter(html, marker) {
  let idx = html.indexOf(marker);
  if (idx < 0) return null;
  idx += marker.length;
  while (/\s/.test(html[idx])) idx++;
  if (html[idx] !== '{') return null;
  let depth = 0, inStr = false, esc = false;
  for (let i = idx; i < html.length; i++) {
    const c = html[i];
    if (inStr) {
      if (esc) esc = false;
      else if (c === '\\') esc = true;
      else if (c === '"') inStr = false;
    } else {
      if (c === '"') inStr = true;
      else if (c === '{') depth++;
      else if (c === '}') { depth--; if (depth === 0) return JSON.parse(html.slice(idx, i + 1)); }
    }
  }
  return null;
}
function firstKey(o, key) {
  if (!o || typeof o !== 'object') return undefined;
  if (o[key] !== undefined) return o[key];
  for (const k in o) { const r = firstKey(o[k], key); if (r !== undefined) return r; }
  return undefined;
}
function parsePage(file) {
  const html = fs.readFileSync(file, 'utf8');
  const data = extractJsonAfter(html, 'ytInitialData = ') || extractJsonAfter(html, 'ytInitialData=');
  const rows = [];
  (function walk(o) {
    if (!o || typeof o !== 'object') return;
    if (o.lockupViewModel) {
      const v = o.lockupViewModel;
      const md = v.metadata?.lockupMetadataViewModel;
      const meta = md?.metadata?.contentMetadataViewModel?.metadataRows || [];
      const parts = [];
      for (const r of meta) for (const p of (r.metadataParts || [])) if (p.text?.content) parts.push(p.text.content);
      rows.push({ id: v.contentId, title: md?.title?.content || '', meta: parts.join(' | ') });
    }
    if (o.shortsLockupViewModel) {
      const v = o.shortsLockupViewModel;
      rows.push({ id: firstKey(v, 'videoId'), title: v.overlayMetadata?.primaryText?.content || '' });
    }
    for (const k in o) walk(o[k]);
  })(data);
  return rows;
}

const metas = JSON.parse(fs.readFileSync(path.join(RAW, 'videos-meta.json'), 'utf8'));
const metaById = Object.fromEntries(metas.map((m) => [m.id, m]));
const videoRows = parsePage(FILES.videos);
const shortRows = parsePage(FILES.shorts);
const streamRows = parsePage(FILES.streams);

const lines = [];
lines.push('# Pavlovic — YouTube catalogue');
lines.push('');
lines.push('Channel: [Pavlovic (@PavlovicNomad)](https://www.youtube.com/@PavlovicNomad) · ID `UCpj6ByB5NCdArGtEq41czVA` · catalogued 2026-12-08.');
lines.push('');
lines.push(`Catalogued from the channel tabs: ${videoRows.length} long-form videos, ${shortRows.length} shorts, ${streamRows.length} live streams (first page of each tab; continuations exist).`);
lines.push('');
lines.push('## Long-form videos');
lines.push('');
lines.push('| ID | Title | Published | Length | Views | URL |');
lines.push('|---|---|---|---|---|---|');
for (const v of videoRows) {
  const m = metaById[v.id] || {};
  const date = (m.date || '').slice(0, 10);
  const len = m.lengthSeconds ? `${Math.floor(m.lengthSeconds / 60)}:${String(m.lengthSeconds % 60).padStart(2, '0')}` : '';
  lines.push(`| ${v.id} | ${(v.title || m.title || '').replace(/\|/g, '\\|')} | ${date} | ${len} | ${m.views || v.meta || ''} | https://www.youtube.com/watch?v=${v.id} |`);
}
lines.push('');
lines.push('## Live streams (first page)');
lines.push('');
lines.push('| ID | Title | Stats | URL |');
lines.push('|---|---|---|---|');
for (const v of streamRows) lines.push(`| ${v.id} | ${v.title.replace(/\|/g, '\\|')} | ${v.meta} | https://www.youtube.com/watch?v=${v.id} |`);
lines.push('');
lines.push('## Shorts (first page)');
lines.push('');
lines.push('| ID | Title | URL |');
lines.push('|---|---|---|');
for (const v of shortRows) lines.push(`| ${v.id} | ${v.title.replace(/\|/g, '\\|')} | https://www.youtube.com/shorts/${v.id} |`);
lines.push('');
lines.push('## Full descriptions / strategy notes');
lines.push('');
lines.push('Full watch-page descriptions (including chapter lists) are stored in `raw/videos-meta.json`.');
lines.push('Transcripts are in `raw/tr/<id>.en-orig.txt` with `[MM:SS]` timestamps.');

fs.writeFileSync(OUT, lines.join('\n') + '\n');
console.log('wrote', OUT, lines.length, 'lines');
