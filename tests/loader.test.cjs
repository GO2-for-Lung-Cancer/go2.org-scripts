const { chromium } = require('playwright')
const { serve } = require('./helpers.cjs')
const { server, base } = serve('loader.html')
;(async () => {
  const b = await chromium.launch()
  const page = await b.newPage()
  const errs = []
  page.on('console', (m) => m.type() === 'error' && errs.push(m.text()))
  page.on('pageerror', (e) => errs.push(e.message))
  const reqs = []
  await page.route('https://hook.us2.make.com/**', (r) => {
    reqs.push(r.request().url())
    r.fulfill({ status: 200, body: 'Accepted' })
  })
  await page.goto(base)
  await page.waitForTimeout(1000)
  const hrefs = await page.evaluate(() => {
    const opened = []
    window.open = (u) => opened.push(u)
    document.querySelectorAll('[social-share]:not([href^="https"])').forEach((a) => a.click())
    return opened
  })
  await page.fill('[data-webhook$="/B"] input', 'b@example.com')
  await page.click('[data-webhook$="/B"] button')
  await page.waitForTimeout(500)
  console.log(JSON.stringify({ hrefs, reqs, errs }))
  let fails = 0
  const c = (n, ok) => {
    console.log((ok ? 'PASS ' : 'FAIL ') + n)
    if (!ok) fails++
  }
  c('both social-share blocks initialized', hrefs.length === 3)
  c('second email-subscribe posts to its own webhook', reqs.length === 1 && reqs[0].endsWith('/B'))
  const igLabel = await page.getAttribute('#ig', 'aria-label')
  c('icon-only share link gets a name', igLabel === 'GO2 for Lung Cancer on Instagram')
  c('share links with text keep no extra label', (await page.getAttribute('#s1 a', 'aria-label')) === null)
  c('no loader errors', errs.length === 0)
  await b.close()
  server.close()
  process.exit(fails ? 1 : 0)
})()
