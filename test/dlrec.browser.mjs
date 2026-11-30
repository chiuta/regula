// Regula: descărcarea notației (.txt) — test în browser (Playwright, rețea blocată). Rulare: PW_ROOT=... node test/dlrec.browser.mjs
import {createRequire} from 'node:module'; import path from 'node:path'; import {fileURLToPath} from 'node:url'; import fs from 'node:fs';
const require = createRequire(process.env.PW_ROOT || import.meta.url);
const {chromium} = require('playwright');
const FILE = 'file://' + path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'index.html');
let ok = 0, bad = 0; const check = (n, c, x) => { if (c) { ok++; console.log('  ok  ' + n); } else { bad++; console.log('  FAIL ' + n + (x !== undefined ? ' -> ' + JSON.stringify(x) : '')); } };
const b = await chromium.launch({executablePath: process.env.CHROMIUM_PATH || undefined, args: ['--no-sandbox']});
const ctx = await b.newContext({acceptDownloads: true, serviceWorkers: 'block'}); const net = [], errs = [];
await ctx.route(/^https?:/, (r) => { net.push(r.request().url()); r.abort(); });
const p = await ctx.newPage(); p.on('pageerror', (e) => errs.push(e.message));
await p.goto(FILE); await p.waitForSelector('#rg-dlrec', {state: 'attached'});
const btn = p.locator('#rg-dlrec'); await btn.scrollIntoViewIfNeeded();
let [d] = await Promise.all([p.waitForEvent('download'), btn.click()]);
let f = await d.path(); let txt = fs.readFileSync(f, 'utf8');
check('nume de fișier *-notatie.txt', /-notatie\.txt$/.test(d.suggestedFilename()), d.suggestedFilename());
check('antet „Regula — joc”', /^Regula — .+\n/.test(txt), txt);
// o mutare: primul punct activ de pe tablă
const pts = p.locator('#rg-ov button:not([disabled])'); const n = await pts.count();
if (n) { await pts.first().click().catch(() => {}); await p.waitForTimeout(400); }
[d] = await Promise.all([p.waitForEvent('download'), btn.click()]);
txt = fs.readFileSync(await d.path(), 'utf8');
check('după o mutare notația conține „1.”', /1\. \S/.test(txt), txt);
// paritatea cheilor în 8 limbi e verificată de test/data.test.mjs (btn_dlrec)
check('fără cereri de rețea', net.length === 0, net.slice(0, 3));
check('fără erori JS', errs.length === 0, errs);
await b.close(); console.log(ok + ' ok, ' + bad + ' FAIL'); process.exit(bad ? 1 : 0);
