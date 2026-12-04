const { chromium } = require('playwright')
const { serve } = require('./helpers.cjs')
const { server, base } = serve('forms.html')
let fails = 0
const c = (n, ok, x = '') => {
  console.log((ok ? 'PASS ' : 'FAIL ') + n + ' ' + x)
  if (!ok) fails++
}
;(async () => {
  const b = await chromium.launch()
  const page = await b.newPage()
  await page.route('https://hook.us2.make.com/**', (r) => r.fulfill({ status: 200, body: 'Accepted' }))
  await page.goto(base)
  await page.waitForTimeout(800)
  await page.click('[data-component=join-us-form] [data-form=submit-btn] .button_text')
  await page.waitForTimeout(200)
  const st = await page.evaluate(() => {
    const f = [...document.querySelectorAll('[data-component=join-us-form] input')]
    return {
      focused: document.activeElement?.name,
      fields: f.map((i) => ({
        n: i.name,
        inv: i.getAttribute('aria-invalid'),
        desc:
          i.getAttribute('aria-describedby') &&
          document.getElementById(i.getAttribute('aria-describedby'))?.textContent,
      })),
    }
  })
  c('join-us focus moves to first invalid field', st.focused === 'first-name', st.focused)
  c(
    'join-us invalid fields have aria-invalid and a described error',
    st.fields.filter((f) => f.inv === 'true' && f.desc).length === 4,
    JSON.stringify(st.fields)
  )
  await page.fill('[name=first-name]', 'Ann')
  await page.click('[data-component=join-us-form] [data-form=submit-btn] .button_text')
  await page.waitForTimeout(200)
  const st2 = await page.evaluate(() => ({
    focused: document.activeElement?.name,
    first: document.querySelector('[name=first-name]').getAttribute('aria-invalid'),
    firstDesc: document.querySelector('[name=first-name]').getAttribute('aria-describedby'),
  }))
  c('fixed field loses aria-invalid and describedby', st2.first === null && st2.firstDesc === null, JSON.stringify(st2))
  c('focus moves to next invalid field', st2.focused === 'last-name', st2.focused)
  const links = await page.evaluate(() => ({
    empty: document.querySelectorAll('#footer button[type=submit] a.item-link').length,
    kept: document.querySelectorAll('#labelled-btn a.item-link').length,
  }))
  c('empty link inside the signup button is removed', links.empty === 0, JSON.stringify(links))
  c('a labelled link inside a button is kept', links.kept === 1, JSON.stringify(links))
  const divLink = await page.evaluate(() => {
    const a = document.querySelector('[data-component=join-us-form] [data-form=submit-btn] a.item-link')
    return a && { label: a.getAttribute('aria-label'), role: a.getAttribute('role') }
  })
  const cards = await page.evaluate(() =>
    ['c-btn', 'c-card', 'c-logo'].map((id) => document.querySelector(`#${id} a.item-link`)?.getAttribute('aria-label'))
  )
  c(
    'card links are named after the button, heading or visible text',
    cards[0] === 'Learn more' && cards[1] === 'Free educational materials' && cards[2] === '23 and Me',
    JSON.stringify(cards)
  )
  c(
    'empty link in a div submit button is named and kept',
    divLink?.label === 'Subscribe' && divLink?.role === 'button',
    JSON.stringify(divLink)
  )
  await page.click('#footer button[type=submit]')
  await page.waitForTimeout(200)
  const st3 = await page.evaluate(() => {
    const i = document.getElementById('footer-email')
    return {
      focused: document.activeElement === i,
      inv: i.getAttribute('aria-invalid'),
      desc: document.getElementById(i.getAttribute('aria-describedby') || 'x')?.textContent,
    }
  })
  c(
    'footer email error is linked and focused',
    st3.focused && st3.inv === 'true' && /valid email/.test(st3.desc || ''),
    JSON.stringify(st3)
  )
  c(
    'join-us errors untouched by footer validation',
    (await page.$$eval('[data-component=join-us-form] .validation-error', (e) => e.length)) === 3
  )
  await b.close()
  server.close()
  console.log(fails ? fails + ' FAILED' : 'ALL PASSED')
  process.exit(fails ? 1 : 0)
})()
