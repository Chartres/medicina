// The persona journeys of docs/PERSONAS.md, walked on a phone (390×844) on the public lesson, with a shot per
// step in e2e/shots/persona-*.png (committed: they are the evidence of the pass; look at them after a change).
//   npm run build && node e2e/personas.mjs
// lesson.mjs owns the mechanics of every lesson; this file owns the errands. Narration is not walked here
// (lesson.mjs checks it). Same browser as lesson.mjs: system Chrome, or PW_CHROMIUM=/path/to/chromium.
import { createRequire } from 'node:module'
import assert from 'node:assert/strict'
import { mkdirSync } from 'node:fs'
import { spawn } from 'node:child_process'

const require = createRequire(import.meta.url)
const { chromium } = require('playwright')
const dir = new URL('..', import.meta.url).pathname
const out = dir + 'e2e/shots/'
mkdirSync(out, { recursive: true })
const PORT = 8767, HOME = `http://localhost:${PORT}/`, SLUG = 'deleni-bunky'

const server = spawn('npx', ['vite', 'preview', '--port', String(PORT), '--strictPort'], { cwd: dir, stdio: 'ignore' })
await new Promise((r) => setTimeout(r, 2500))
const browser = await chromium.launch({ ...(process.env.PW_CHROMIUM ? { executablePath: process.env.PW_CHROMIUM } : { channel: 'chrome' }), args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] })
const errors = []

async function open(url) {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 })
  await page.route((u) => u.origin !== `http://localhost:${PORT}` && !/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname) && u.protocol !== 'data:' && u.protocol !== 'blob:', (r) => r.abort())
  page.on('pageerror', (e) => errors.push(String(e)))
  await page.goto(url)
  return page
}
async function lessonFrame(page) {
  await page.waitForSelector('#lesson')
  const f = page.frame({ url: /model\.html/ }) ?? await page.waitForEvent('framenavigated', (x) => /model\.html/.test(x.url()))
  await f.waitForFunction(() => window.app && document.querySelector('#name')?.textContent, null, { timeout: 15000 })
  await page.waitForTimeout(2200) // the opening turn settles
  return f
}

try {
  // P2 · first-time phone visitor: lands on a lesson from a link; within one screen sees how to go on, and the thumb reaches it
  {
    const page = await open(HOME + SLUG + '/')
    const lesson = await lessonFrame(page)
    const next = lesson.locator('#stepNext')
    assert.match(await next.textContent(), /^Další: /)
    const box = await next.boundingBox()
    assert.ok(box && box.height >= 48 && box.width >= 390 - 80, 'Další is not a thumb target ' + JSON.stringify(box))
    await page.screenshot({ path: out + 'persona-p2-landing.png' })
    await next.click()
    await page.waitForTimeout(400)
    await page.screenshot({ path: out + 'persona-p2-step-2.png' })
    await page.close()
  }

  // P1 · the learner: home → lesson → steps through a track → "Co se děje" → checks herself in Najdi and Pojmenuj
  {
    const page = await open(HOME)
    await page.waitForSelector(`.lesson[href="/${SLUG}/"]`)
    await page.screenshot({ path: out + 'persona-p1-home.png' })
    await page.click(`.lesson[href="/${SLUG}/"]`)
    const lesson = await lessonFrame(page)
    const n = await lesson.evaluate(() => app.def.tracks[0].steps.length)
    for (let i = 1; i < n; i++) await lesson.click('#stepNext')
    assert.equal((await lesson.textContent('#stepNext')).trim(), 'Teď si to ověř')
    await lesson.click('#dWhat summary')
    await page.waitForTimeout(300)
    await page.screenshot({ path: out + 'persona-p1-track-end.png', fullPage: true })
    await lesson.click('#stepNext')
    assert.equal(await lesson.evaluate(() => app.step), 'find')
    await page.waitForTimeout(300)
    await page.screenshot({ path: out + 'persona-p1-najdi.png' })
    await lesson.click('[data-step=name]')
    await page.waitForTimeout(200)
    const key = String(await lesson.evaluate(() => app.task.key))
    await lesson.click(`#opts button[data-k="${key}"]`)
    assert.match(await lesson.textContent('#nameVerdict'), /^Ano\./)
    await lesson.locator('#nameVerdict').scrollIntoViewIfNeeded()
    await page.waitForTimeout(300)
    await page.screenshot({ path: out + 'persona-p1-pojmenuj.png' })
    // her place is kept: the home page shows the progress she made
    await page.goto(HOME)
    const prog = page.locator(`.lesson[href="/${SLUG}/"] .prog`)
    await prog.waitFor()
    await prog.scrollIntoViewIfNeeded()
    await page.waitForTimeout(300)
    await page.screenshot({ path: out + 'persona-p1-home-progress.png' })
    await page.close()
  }
  assert.deepEqual(errors, [])
  console.log('ok personas')
} finally {
  await browser.close(); server.kill()
}
