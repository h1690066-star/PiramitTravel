import { chromium } from 'playwright-core'
import sharp from 'sharp'

// Capture the same aircraft without the scene or UI for WebGL-free devices.
const browser = await chromium.launch({
  channel: 'chrome',
  headless: true,
  args: ['--enable-unsafe-swiftshader'],
})
try {
  const page = await browser.newPage({
    viewport: { width: 2140, height: 1400 },
    reducedMotion: 'reduce',
  })
  await page.goto('http://127.0.0.1:5173/')
  await page.waitForSelector('.ready', { timeout: 10000 })
  await page.addStyleTag({
    content:
      'body,html,.stage{background:transparent!important} .stage::after,.sky,.intro,header,.about{display:none!important}',
  })
  const buf = await page.screenshot({ omitBackground: true })
  const x = Math.floor(2140 * (0.5 - 0.42)),
    y = Math.floor(1400 * 0.563 - 380)
  await sharp(buf)
    .extract({ left: x, top: y, width: 1798, height: 760 })
    .webp({ quality: 96 })
    .toFile('public/images/jet.webp')
} finally {
  await browser.close()
}
