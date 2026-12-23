// Choosing a language in the console, against a real gateway with no backend:
// before sign-in, after it without losing the memory-only token, right to left,
// and never applied to what a backend sends.
import assert from 'node:assert/strict'
import { spawn } from 'node:child_process'
import { createServer } from 'node:net'
import { fileURLToPath } from 'node:url'
const { chromium } = await import(process.env.PLAYWRIGHT_MODULE || 'playwright')
const root = fileURLToPath(new URL('..', import.meta.url))
const port = await new Promise(done => { const s = createServer().listen(0, '127.0.0.1', () => { const { port } = s.address(); s.close(() => done(port)) }) })
const origin = `http://127.0.0.1:${port}`
const gateway = spawn('python3', [root + 'nix/gateway.py'], { stdio: 'ignore', env: { ...process.env,
  REBEKAH_GATEWAY_PORT: String(port), REBEKAH_GATEWAY_TOKEN: 'fixture-token', REBEKAH_GATEWAY_EXPOSE: 'weftmark',
  WEFTMARK_HOST: '127.0.0.1', WEFTMARK_PORT: '1', REBEKAH_GATEWAY_UI_DIR: root + 'nix/ui' } })
let browser
try {
  for (let i = 0; ; i++) {
    try { if ((await fetch(origin + '/healthz')).ok) break } catch { /* starting */ }
    if (i > 100) throw new Error('The gateway did not start')
    await new Promise(done => setTimeout(done, 50))
  }
  browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined, headless: true })
  const context = await browser.newContext({ locale: 'sv-SE', viewport: { width: 390, height: 844 } })
  const page = await context.newPage()
  const errors = [], external = []
  page.on('pageerror', error => errors.push(error.message))
  page.on('request', request => { if (!request.url().startsWith(origin + '/')) external.push(request.url()) })
  // A backend's own words, some of which are also texts of ours.
  await page.route('**/weftmark/v0/kanban', route => route.fulfill({ json: { cards: [
    { kind: 'change_set', id: 'cs-1', title: 'Refresh', lane: 'active', readiness: 'not_ready', attention: [] }], plan_cards: [] } }))
  await page.goto(origin + '/')
  await page.getByRole('tab', { name: 'Arbete' }).waitFor()
  assert.equal(await page.locator('html').getAttribute('lang'), 'sv')
  assert.equal(await page.evaluate(() => localStorage.getItem('ragbaz.language')), null, 'a guess is not saved')
  await page.getByRole('button', { name: 'Anslut' }).click()
  await page.getByLabel('Bearer-token').fill('fixture-token')
  await page.getByRole('button', { name: 'Använd token' }).click()
  await page.locator('#board .card').waitFor()
  assert.equal(await page.locator('#board .card .t').innerText(), 'Refresh', 'backend text is never translated')

  const picker = page.locator('#langPicker')
  assert.equal(await picker.locator('optgroup').count(), 4)
  assert.equal(await picker.locator('option').count(), 27)
  for (const [code, work, dir] of [['fi', 'Työ', 'ltr'], ['es', 'Trabajo', 'ltr'], ['de', 'Arbeit', 'ltr'], ['fr', 'Travail', 'ltr'], ['ru', 'Работа', 'ltr'], ['zh', '工作', 'ltr'], ['ar', 'العمل', 'rtl'], ['en', 'Work', 'ltr']]) {
    await picker.selectOption(code)
    await page.getByRole('tab', { name: work, exact: true }).waitFor()
    assert.equal(await page.locator('html').getAttribute('dir'), dir)
    assert.equal(await page.locator('#signout').isVisible(), true, 'changing language keeps the session')
    const { scroll, client } = await page.evaluate(() => ({ scroll: document.documentElement.scrollWidth, client: document.documentElement.clientWidth }))
    assert.ok(scroll <= client, `${code} is wider than the screen: ${scroll} > ${client}`)
    if (process.env.SHOTS) await page.screenshot({ path: `${process.env.SHOTS}/rebekah-${code}.png` })
  }
  // No texts yet: the choice is kept, its fallback is shown, and it says so.
  await picker.selectOption('se')
  await page.getByText('Det finns inga texter på det här språket än. Visas på Svenska.').waitFor()
  assert.equal(await picker.inputValue(), 'se')
  // A link from another RAGBAZ site carries its choice.
  await page.goto(origin + '/?lang=de')
  await page.getByRole('tab', { name: 'Arbeit' }).waitFor()
  assert.equal(await page.evaluate(() => localStorage.getItem('ragbaz.language')), 'de')
  // Without the texts the console still works, in English.
  await page.route('**/ui/languages/*.json', route => route.abort())
  await page.reload()
  await page.getByRole('tab', { name: 'Work', exact: true }).waitFor()
  assert.deepEqual(errors, [])
  assert.deepEqual(external, [])
  console.log('Console language checks passed')
} finally { await browser?.close(); gateway.kill() }
