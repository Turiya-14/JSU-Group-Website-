/* ==========================================================================
   JSU — launch assets, generated locally with headless Chrome (no npm deps).
     node tools/make-launch-assets.js
   Writes (site root):
     favicon.svg              copy of assets/brand/jsu-mark.svg (unchanged)
     favicon-32.png           32×32
     apple-touch-icon.png     180×180 (mark on stone, 12% padding)
     icon-192.png, icon-512.png
     og-image.jpg             1200×630, rendered from tools/og-template.html
   The brand file is only read, never edited. Needs Google Chrome installed.
   ========================================================================== */
'use strict';
const fs = require('fs');
const path = require('path');
const { spawn } = require('child_process');

const ROOT = path.resolve(__dirname, '..');
const CHROME = process.env.CHROME || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const MARK = path.join(ROOT, 'assets/brand/jsu-mark.svg');
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const fileUrl = (p) => require('url').pathToFileURL(p).href;

async function main() {
  fs.copyFileSync(MARK, path.join(ROOT, 'favicon.svg'));

  const port = 9500 + Math.floor(Math.random() * 300);
  const prof = path.join(require('os').tmpdir(), 'jsu-assets-' + port);
  const chrome = spawn(CHROME, ['--headless=new', '--remote-debugging-port=' + port, '--user-data-dir=' + prof, '--no-first-run', '--hide-scrollbars', '--allow-file-access-from-files', 'about:blank'], { stdio: 'ignore' });
  let targets = [];
  for (let i = 0; i < 50 && !targets.length; i++) { try { targets = await (await fetch('http://127.0.0.1:' + port + '/json/list')).json(); } catch (e) {} await sleep(200); }
  const ws = new WebSocket(targets.find((t) => t.type === 'page').webSocketDebuggerUrl);
  await new Promise((r) => ws.addEventListener('open', r));
  let id = 0; const pend = new Map(); const loads = [];
  ws.addEventListener('message', (ev) => { const m = JSON.parse(ev.data); if (m.id && pend.has(m.id)) { pend.get(m.id)(m.result); pend.delete(m.id); } if (m.method === 'Page.loadEventFired') loads.splice(0).forEach((r) => r()); });
  const send = (method, params = {}) => new Promise((res) => { const i = ++id; pend.set(i, res); ws.send(JSON.stringify({ id: i, method, params })); });
  await send('Page.enable');

  async function shoot(url, w, h, out, format) {
    await send('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 1, mobile: false });
    const loaded = new Promise((r) => loads.push(r));
    await send('Page.navigate', { url });
    await loaded;
    await sleep(900); // fonts
    const r = await send('Page.captureScreenshot', { format, quality: format === 'jpeg' ? 88 : undefined, clip: { x: 0, y: 0, width: w, height: h, scale: 1 } });
    fs.writeFileSync(path.join(ROOT, out), Buffer.from(r.data, 'base64'));
    console.log('wrote', out);
  }

  // a data: page cannot load file:// images, so the mark goes in as a data URI (read only)
  const markUrl = 'data:image/svg+xml;base64,' + fs.readFileSync(MARK).toString('base64');
  const icon = (size, pad, bg) => 'data:text/html,' + encodeURIComponent(
    `<html><body style="margin:0;width:${size}px;height:${size}px;background:${bg};display:grid;place-items:center">` +
    `<img src="${markUrl}" style="width:${size - 2 * pad}px;height:${size - 2 * pad}px"></body></html>`);
  // transparent backgrounds need a transparent page
  await send('Emulation.setDefaultBackgroundColorOverride', { color: { r: 0, g: 0, b: 0, a: 0 } });
  await shoot(icon(32, 0, 'transparent'), 32, 32, 'favicon-32.png', 'png');
  await send('Emulation.setDefaultBackgroundColorOverride', {});
  await shoot(icon(180, 22, '#F2EEE6'), 180, 180, 'apple-touch-icon.png', 'png');
  await shoot(icon(192, 20, '#F2EEE6'), 192, 192, 'icon-192.png', 'png');
  await shoot(icon(512, 56, '#F2EEE6'), 512, 512, 'icon-512.png', 'png');
  await shoot(fileUrl(path.join(ROOT, 'tools/og-template.html')), 1200, 630, 'og-image.jpg', 'jpeg');

  ws.close(); chrome.kill(); await sleep(300);
  try { fs.rmSync(prof, { recursive: true, force: true }); } catch (e) {}
}
main().catch((e) => { console.error(e); process.exit(1); });
