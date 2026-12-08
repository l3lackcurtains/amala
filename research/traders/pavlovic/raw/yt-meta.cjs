// Fetch YouTube watch pages and extract title, publish date, shortDescription.
// Usage: node yt-meta.cjs <outJson> <videoId> [videoId...]
const https = require('https');
const fs = require('fs');

const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36';

function request(url) {
  return new Promise((resolve, reject) => {
    const u = new URL(url);
    const req = https.request(u, { method: 'GET', headers: { 'User-Agent': UA, 'Accept-Language': 'en-US,en;q=0.9' } }, (r) => {
      if (r.statusCode >= 300 && r.statusCode < 400 && r.headers.location) {
        return resolve(request(new URL(r.headers.location, url).href));
      }
      let d = '';
      r.on('data', (c) => (d += c));
      r.on('end', () => resolve({ status: r.statusCode, body: d }));
    });
    req.on('error', reject);
    req.end();
  });
}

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

(async () => {
  const outFile = process.argv[2];
  const ids = process.argv.slice(3);
  const out = [];
  for (const id of ids) {
    try {
      const page = await request(`https://www.youtube.com/watch?v=${id}&hl=en`);
      const player = extractJsonAfter(page.body, 'ytInitialPlayerResponse = ') || extractJsonAfter(page.body, 'ytInitialPlayerResponse=');
      const vd = player && player.videoDetails;
      const mf = player && player.microformat && player.microformat.playerMicroformatRenderer;
      if (!vd) { out.push({ id, error: 'no videoDetails', status: page.status }); console.error(id, 'no videoDetails'); continue; }
      out.push({
        id,
        title: vd.title,
        date: mf && mf.publishDate,
        lengthSeconds: vd.lengthSeconds,
        views: vd.viewCount,
        description: vd.shortDescription || '',
        keywords: vd.keywords || [],
      });
      console.error(id, 'ok', vd.title);
    } catch (e) {
      out.push({ id, error: e.message });
      console.error(id, 'ERR', e.message);
    }
  }
  fs.writeFileSync(outFile, JSON.stringify(out, null, 2));
  console.log('wrote', outFile, out.length);
})();
