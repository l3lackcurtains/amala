// Convert YouTube auto-sub VTT files to compact [MM:SS] transcript text.
// Usage: node vtt2txt.cjs <file.vtt> [file.vtt...]
const fs = require('fs');

function tsToMMSS(ts) {
  const m = ts.match(/^(\d+):(\d+):(\d+)[.,](\d+)/);
  if (!m) return '00:00';
  const h = parseInt(m[1], 10), mi = parseInt(m[2], 10), s = parseInt(m[3], 10);
  return h ? `${h}:${String(mi).padStart(2, '0')}:${String(s).padStart(2, '0')}` : `${String(mi).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}
function clean(t) {
  return t
    .replace(/<[^>]+>/g, '')
    .replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'")
    .replace(/\s+/g, ' ')
    .trim();
}

for (const file of process.argv.slice(2)) {
  const raw = fs.readFileSync(file, 'utf8').replace(/\r/g, '');
  const blocks = raw.split(/\n\n+/);
  const out = [];
  let last = '';
  for (const b of blocks) {
    const lines = b.split('\n').filter(Boolean);
    const idx = lines.findIndex((l) => /-->/.test(l));
    if (idx < 0) continue;
    const time = tsToMMSS(lines[idx]);
    for (const l of lines.slice(idx + 1)) {
      const t = clean(l);
      if (!t || t === last) continue;
      // Auto-captions roll the previous line into the next cue; drop pure repeats.
      if (last && t.startsWith(last)) {
        const rest = t.slice(last.length).trim();
        if (rest) { out.push(`[${time}] ${rest}`); last = t; }
        continue;
      }
      out.push(`[${time}] ${t}`);
      last = t;
    }
  }
  const outFile = file.replace(/\.vtt$/, '.txt');
  fs.writeFileSync(outFile, out.join('\n') + '\n');
  console.log(outFile, out.length, 'lines');
}
