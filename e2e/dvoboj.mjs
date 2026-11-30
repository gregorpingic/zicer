// Automatski test: odigra cijele dvoboje nasumičnim odgovorima i pada ako se išta sruši.
// Pokretanje: npm run build && npm run e2e   (koristi `vite preview` na portu 4319)
import { chromium } from 'playwright';
import { spawn } from 'node:child_process';

const PORT = 4319;
const URL = `http://localhost:${PORT}/`;
const SKIP = /Izlaz|Pauza|Preskoči|Bodovi|Prijavi|50:50|Dupli|Ukradi|Natrag|Odustani|Cijeli zaslon|A−|A\+|Isključi|Revanš|Početna/;

async function startServer() {
  const p = spawn('npx', ['vite', 'preview', '--port', String(PORT), '--strictPort', '--bypass-lock'], { stdio: 'ignore' });
  for (let k = 0; k < 60; k++) {
    try {
      const r = await fetch(URL);
      if (r.ok) return p;
    } catch {
      /* još se pokreće */
    }
    await new Promise((r) => setTimeout(r, 500));
  }
  p.kill();
  throw new Error('Poslužitelj se nije pokrenuo');
}

async function playMatch(browser, name, setup) {
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } });
  await ctx.addInitScript(() => localStorage.setItem('zicer-sync', 'off'));
  const page = await ctx.newPage();
  page.setDefaultTimeout(8000);
  const errors = [];
  page.on('pageerror', (e) => errors.push('pageerror: ' + e.message));
  page.on('console', (m) => {
    if (m.type() === 'error' && !/Failed to load resource|net::ERR|WebSocket|peerjs/i.test(m.text())) errors.push('console: ' + m.text().slice(0, 300));
  });

  console.log(`  ${name}: otvaram aplikaciju`);
  await page.goto(URL);
  await page.waitForSelector('.home', { timeout: 20000 });
  await page.getByRole('button', { name: /Igra na jednom uređaju/ }).click();
  console.log(`  ${name}: postavke`);
  await setup(page);
  console.log(`  ${name}: počinje dvoboj`);
  await page.getByRole('button', { name: 'Započni dvoboj' }).click();

  let last = '';
  let same = 0;
  let steps = 0;
  for (; steps < 3000; steps++) {
    if (errors.length) break;
    const body = await page.locator('body').innerText().catch(() => '');
    if (/Nešto je pošlo po zlu|Ovo pitanje nije uspjelo/.test(body)) {
      errors.push('ekran za grešku: ' + body.slice(0, 200));
      break;
    }
    if (await page.locator('button', { hasText: 'Revanš' }).count()) break; // kraj dvoboja
    const info = await page.evaluate((skipSrc) => {
      const skip = new RegExp(skipSrc);
      const root = document.querySelector('.game-screen');
      if (!root) return { b: 0, i: 0, text: '' };
      const vis = (el) => !!(el.offsetWidth || el.offsetHeight) && !el.disabled && !el.closest('.toolbar, .joker-bar, .scoreboard');
      document.querySelectorAll('[data-e2e-b],[data-e2e-i]').forEach((el) => { el.removeAttribute('data-e2e-b'); el.removeAttribute('data-e2e-i'); });
      let b = 0, i = 0;
      root.querySelectorAll('button').forEach((el) => { if (vis(el) && !skip.test(el.innerText.trim())) { el.setAttribute('data-e2e-b', String(b++)); } });
      root.querySelectorAll('input, textarea').forEach((el) => { if (vis(el) && el.type !== 'checkbox') { el.setAttribute('data-e2e-i', String(i++)); } });
      return { b, i, text: root.innerText.slice(0, 400) };
    }, SKIP.source);
    if (info.i) {
      const k = Math.floor(Math.random() * info.i);
      const inp = page.locator(`[data-e2e-i="${k}"]`);
      const mode = await inp.getAttribute('inputmode').catch(() => null);
      const val = mode === 'decimal' || mode === 'numeric' ? String(Math.floor(Math.random() * 2000) + 1) : ['pizza', 'more', 'Zagreb', 'pas', 'ne znam'][Math.floor(Math.random() * 5)];
      await inp.fill(val, { timeout: 1000 }).catch(() => {});
      await inp.press('Enter', { timeout: 1000 }).catch(() => {});
    }
    if (info.b) await page.locator(`[data-e2e-b="${Math.floor(Math.random() * info.b)}"]`).click({ timeout: 1500 }).catch(() => {});
    await page.waitForTimeout(40);
    const now = info.text;
    if (steps % 250 === 0) console.log(`  … ${name}: korak ${steps}`);
    if (now === last) same++;
    else same = 0;
    last = now;
    if (same > 400) {
      errors.push('zapelo na: ' + now.slice(0, 200));
      break;
    }
  }
  if (steps >= 3000) errors.push('dvoboj nije završio u 3000 koraka');
  await ctx.close();
  console.log(`${errors.length ? '✗' : '✓'} ${name} (${steps} koraka)`);
  return errors;
}

const server = await startServer();
const browser = await chromium.launch();
let failed = [];
try {
  // 1) Svaka vrsta igre jednom: prilagođeni dvoboj, 17 rundi po 2 pitanja, bez vremena, dva igrača.
  failed.push(...(await playMatch(browser, 'Sve vrste igara (dva igrača)', async (p) => {
    await p.locator('.mode', { hasText: 'Prilagođena igra' }).click();
    for (let i = 0; i < 20; i++) await p.locator('.stepper button', { hasText: '+' }).click();
    await p.locator('.custom-opts .seg button', { hasText: '2' }).click();
    const fin = p.locator('label.check', { hasText: 'Veliko finale' }).locator('input');
    if (await fin.isChecked()) await fin.uncheck();
    await p.getByRole('button', { name: 'Bez ograničenja' }).click();
  })));
  // 2) Brzi dvoboj protiv računala (vrijeme za odgovor, tema Sport).
  failed.push(...(await playMatch(browser, 'Brzi dvoboj protiv računala', async (p) => {
    await p.getByRole('button', { name: /Računalo/ }).click();
    await p.locator('.mode', { hasText: 'Brzi dvoboj' }).click();
    await p.getByRole('button', { name: 'Brzo' }).click();
    await p.locator('.theme-chips .chip', { hasText: 'Sport' }).click();
  })));
} finally {
  await browser.close();
  server.kill();
}
if (failed.length) {
  console.error('GREŠKE:\n' + failed.join('\n'));
  process.exit(1);
}
console.log('Svi dvoboji odigrani bez greške.');
