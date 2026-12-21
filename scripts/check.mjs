import { pathToFileURL } from 'node:url'
import { mkdirSync } from 'node:fs'
import { chromium } from 'playwright-core'
import assert from 'node:assert/strict'
mkdirSync('.work', { recursive: true })
const browser = await chromium.launch({
  channel: 'chrome',
  headless: true,
  args: ['--enable-unsafe-swiftshader'],
})
const offline = process.argv.includes('--offline')
const base = offline ? pathToFileURL('Piramit Travel.html').href : 'http://127.0.0.1:5173'
try {
  for (let [width, height, type] of [
    [1440, 900, 'desktop'],
    [390, 844, 'phone'],
    [768, 1024, 'tablet'],
    [844, 390, 'landscape'],
    [1280, 720, 'reduced'],
    [320, 568, 'small'],
  ]) {
    const page = await browser.newPage({
      viewport: { width, height },
      reducedMotion: type === 'reduced' ? 'reduce' : 'no-preference',
    })
    page.setDefaultTimeout(8000)
    if (offline) await page.context().setOffline(true)
    page.on('console', (m) => {
      if (m.type() === 'error') console.log(m.text().slice(0, 300))
    })
    page.on('pageerror', (e) => console.log('JS ERROR', e))
    await page.addInitScript(() => {
      window.open = (href) => {
        window.testLink = href
      }
    })
    if (type === 'tablet')
      await page.addInitScript(() => {
        const getContext = HTMLCanvasElement.prototype.getContext
        HTMLCanvasElement.prototype.getContext = function (key, ...args) {
          return key === 'webgl2' ? null : getContext.call(this, key, ...args)
        }
      })
    await page.goto(base)
    if (type !== 'tablet') await page.waitForSelector('.ready')
    await page.evaluate(() => document.fonts.ready)
    await page.waitForTimeout(900)
    async function shot(name) {
      await page.waitForTimeout(250)
      await page.screenshot({ path: '.work/' + type + '-' + name + '.png' })
      const sizes = await page.evaluate(() => [document.body.scrollWidth, window.innerWidth])
      assert.ok(sizes[0] <= sizes[1], type + ' ' + name + ' overflow ' + sizes)
    }
    async function section(selector, adj = 0) {
      await page.evaluate(
        ([selector, adj]) =>
          window.scrollTo({
            top: scrollY + document.querySelector(selector).getBoundingClientRect().top + adj,
            behavior: 'instant',
          }),
        [selector, adj],
      )
    }
    await shot('home')
    if (type === 'desktop') {
      await page.click('#sound')
      assert.equal(await page.getAttribute('#sound', 'aria-pressed'), 'true')
      await page.click('#sound')
      await section('#home', height * 0.56)
      await page.waitForTimeout(550)
      await shot('mid')
    }
    await section('#about')
    await page.waitForTimeout(580)
    await shot('about')
    await section('#tours')
    await shot('tours')
    if (type !== 'landscape') {
      await page.click('.place[data-index="0"]')
      await shot('modal')
      await page.locator('dialog input').fill('2031-05-30')
      await page.click('dialog [data-change="1"]')
      await page.click('dialog [type="submit"]')
      const link = await page.evaluate(() => window.testLink)
      assert.match(decodeURIComponent(link), /30.05.2031.*Istanbul.*3 kishilik/)
      await page.keyboard.press('Escape')
      await page.click('.next')
      await page.waitForTimeout(1100)
      assert.ok((await page.locator('.rail').evaluate((e) => e.scrollLeft)) > 0)
    }
    await section('#services')
    await shot('services')
    await page.locator('summary').nth(1).click()
    assert.ok(
      await page
        .locator('details')
        .nth(1)
        .evaluate((d) => d.open),
    )
    await section('#contacts')
    await shot('contacts')
    await page.click('#language')
    await page.click('#languages button[lang=ru]')
    assert.equal(await page.locator('html').getAttribute('lang'), 'ru')
    await section('#tours')
    await shot('ru')
    await section('#about')
    await shot('ruabout')
    if (width < 921) {
      await page.click('#menu')
      await page.click('nav a[href="#home"]')
    } else await page.click('nav a[href="#home"]')
    await page.waitForTimeout(1400)
    assert.equal(await page.evaluate(() => scrollY), 0)
    console.log(type, 'ok')
    await page.close()
  }
} finally {
  await browser.close()
}
