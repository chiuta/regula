// REGULA — Ctrl/Cmd+Z = anulare, Ctrl+Y / Ctrl+Shift+Z = refacere, de pe tabla de joc (nu se execută cu „npm test”: cere Playwright).
// Rulare: PW_ROOT=<dir cu playwright> node test/ui-undo-keys.e2e.mjs
import {createRequire} from 'node:module'; import path from 'node:path'; import {fileURLToPath, pathToFileURL} from 'node:url';
const require = createRequire(process.env.PW_ROOT || import.meta.url); const {chromium} = require('playwright');
const URL_ = pathToFileURL(path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'index.html')).href;
let pass = 0, fail = 0; const ok = (n, c, x) => { if (c) { pass++; console.log('  ok   ' + n); } else { fail++; console.log('  FAIL ' + n + (x !== undefined ? '  -> ' + JSON.stringify(x) : '')); } };
const browser = await chromium.launch({executablePath: process.env.CHROMIUM_PATH || undefined});
const ctx = await browser.newContext({viewport: {width: 1100, height: 900}, serviceWorkers: 'block'});
await ctx.route(/^https?:/, r => r.abort());
await ctx.addInitScript(() => { if (!sessionStorage.seeded) { sessionStorage.seeded = 1; localStorage.setItem('regula.state', JSON.stringify({id: 'nine-mens-morris', lv: [-1, -1], idxs: [0, 1, 2]})); } });
const page = await ctx.newPage(); const errs = []; page.on('pageerror', e => errs.push(e.message));
await page.goto(URL_); await page.waitForSelector('#rg-ov .rg-pt');
const n = () => page.evaluate(() => (JSON.parse(localStorage.getItem('regula.state')).idxs || []).length);
await page.focus('#rg-ov .rg-pt');
await page.keyboard.press('Control+z'); await page.waitForTimeout(100);
ok('Ctrl+Z anulează o mutare (3 → 2)', await n() === 2, await n());
await page.keyboard.press('Control+z'); await page.waitForTimeout(100);
ok('a doua anulare (→ 1)', await n() === 1, await n());
await page.keyboard.press('Control+y'); await page.waitForTimeout(100);
ok('Ctrl+Y reface (→ 2)', await n() === 2, await n());
await page.keyboard.press('Control+Shift+z'); await page.waitForTimeout(100);
ok('Ctrl+Shift+Z reface (→ 3)', await n() === 3, await n());
await page.keyboard.press('Control+y'); await page.waitForTimeout(100);
ok('refacerea la capăt nu face nimic', await n() === 3, await n());
ok('fără erori JS', errs.length === 0, errs);
await browser.close(); console.log(`\n${pass} reușite, ${fail} eșuate`); process.exit(fail ? 1 : 0);
