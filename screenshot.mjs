import puppeteer from 'puppeteer'

const browser = await puppeteer.launch({ headless: true, args: ['--no-sandbox'] })
const page = await browser.newPage()
await page.setViewport({ width: 885, height: 900 })
await page.goto('http://localhost:5173', { waitUntil: 'networkidle0' })
await new Promise(r => setTimeout(r, 1500))
await page.screenshot({ path: 'screenshot-full.png', fullPage: true })
console.log('Screenshot saved: screenshot-full.png')
await browser.close()
