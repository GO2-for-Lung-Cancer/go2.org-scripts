const { chromium } = require('playwright')
const { serve } = require('./helpers.cjs')
const { server, base } = serve('slider.html')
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
  const r = await page.evaluate(async () => {
    const sw = document.querySelector('[data-component="testimonial-slider"]')
    const next = document.querySelector('[data-slider-arrow="next"]')
    const a = {
      init: sw.classList.contains('swiper-initialized'),
      role: next.getAttribute('role'),
      label: next.getAttribute('aria-label'),
      tab: next.getAttribute('tabindex'),
      slideRole: sw.querySelector('.swiper-slide').getAttribute('role'),
      slideLabel: sw.querySelector('.swiper-slide').getAttribute('aria-label'),
      before: sw.swiper.realIndex,
    }
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', keyCode: 39, bubbles: true }))
    await new Promise((r) => setTimeout(r, 600))
    a.afterKey = sw.swiper.realIndex
    return a
  })
  console.log(JSON.stringify({ r, errs }))
  let fails = 0
  const c = (n, ok) => {
    console.log((ok ? 'PASS ' : 'FAIL ') + n)
    if (!ok) fails++
  }
  c('slider initialized', r.init)
  c('next arrow is a labelled button', r.role === 'button' && r.label === 'Next testimonial' && r.tab === '0')
  c('arrow key moves slider', r.afterKey !== r.before)
  c('no errors', errs.length === 0)
  await b.close()
  server.close()
  process.exit(fails ? 1 : 0)
})()
