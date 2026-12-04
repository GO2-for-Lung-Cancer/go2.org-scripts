const { chromium } = require('playwright')
const { serve } = require('./helpers.cjs')
const { server, base } = serve('forms.html')
let failures = 0
const check = (name, cond, extra = '') => {
  console.log(`${cond ? 'PASS' : 'FAIL'} ${name} ${extra}`)
  if (!cond) failures++
}

async function run(reply) {
  const browser = await chromium.launch()
  const page = await browser.newPage()
  const reqs = []
  const errors = []
  page.on('pageerror', (e) => errors.push(e.message))
  page.on('console', (m) => {
    if (m.type() === 'error') errors.push(m.text())
  })
  await page.route('https://hook.us2.make.com/**', async (route) => {
    reqs.push({ url: route.request().url(), body: route.request().postData() })
    await new Promise((r) => setTimeout(r, 150))
    await route.fulfill(reply)
  })
  await page.goto(base)
  await page.waitForTimeout(800)
  return { browser, page, reqs, errors }
}
const vis = (page, sel) => page.$eval(sel, (el) => getComputedStyle(el).display !== 'none')

;(async () => {
  for (const [label, reply, expectOk] of [
    ['text Accepted', { status: 200, contentType: 'text/plain', body: 'Accepted' }, true],
    ['JSON', { status: 200, contentType: 'application/json', body: '{"ok":true}' }, true],
    ['empty', { status: 200, body: '' }, true],
    ['HTTP 500', { status: 500, body: 'err' }, false],
  ]) {
    // footer: click
    let { browser, page, reqs, errors } = await run(reply)
    await page.click('#footer button')
    await page.waitForTimeout(300)
    check(
      `[${label}] footer invalid email shows error, no request`,
      reqs.length === 0 && (await page.$('[data-component=email-subscribe] .validation-error')) !== null
    )
    await page.fill('#footer-email', 'test@example.com')
    await page.evaluate(() => {
      const b = document.querySelector('#footer button')
      b.click()
      b.click()
      b.click()
    })
    await page.waitForTimeout(800)
    check(`[${label}] footer one request on double click`, reqs.length === 1, `got ${reqs.length}`)
    check(
      `[${label}] footer payload`,
      reqs[0] &&
        JSON.parse(reqs[0].body).email === 'test@example.com' &&
        JSON.parse(reqs[0].body).tag === 'footer' &&
        reqs[0].url.endsWith('/FOOTER')
    )
    check(
      `[${label}] footer ${expectOk ? 'success' : 'fail'} shown`,
      await vis(page, `[data-component=email-subscribe] .w-form-${expectOk ? 'done' : 'fail'}`)
    )
    check(`[${label}] page did not navigate`, page.url() === base)
    await browser.close()

    // footer: Enter key
    ;({ browser, page, reqs, errors } = await run(reply))
    await page.fill('#footer-email', 'enter@example.com')
    await page.press('#footer-email', 'Enter')
    await page.waitForTimeout(800)
    check(
      `[${label}] footer Enter sends to webhook once`,
      reqs.length === 1 && reqs[0].url.endsWith('/FOOTER'),
      JSON.stringify(reqs.map((r) => r.url))
    )
    check(`[${label}] footer Enter no navigation`, page.url() === base, page.url())
    await browser.close()

    // join-us
    ;({ browser, page, reqs, errors } = await run(reply))
    // put a footer error first to check scoping
    await page.click('#footer button')
    await page.waitForTimeout(200)
    await page.click('[data-component=join-us-form] [data-form=submit-btn] .button_text')
    await page.waitForTimeout(300)
    const joinErrs = await page.$$eval('[data-component=join-us-form] .validation-error', (e) => e.length)
    check(
      `[${label}] join-us empty shows 4 errors, no request`,
      joinErrs === 4 && reqs.length === 0,
      `errs ${joinErrs}`
    )
    check(
      `[${label}] join-us errors do not wipe footer error`,
      (await page.$('[data-component=email-subscribe] .validation-error')) !== null
    )
    await page.fill('[name=first-name]', 'Ann')
    await page.fill('[name=last-name]', 'Lee')
    await page.fill('[data-component=join-us-form] [name=email]', 'ann@example.com')
    await page.fill('[name=phone]', '+15555550123')
    await page.evaluate(() => {
      const b = document.querySelector('[data-component=join-us-form] [data-form=submit-btn] .button_text')
      b.click()
      b.click()
    })
    await page.waitForTimeout(800)
    check(
      `[${label}] join-us click sends once to data-webhook (not form action)`,
      reqs.length === 1 && reqs[0].url.endsWith('/JOINUS'),
      JSON.stringify(reqs.map((r) => r.url))
    )
    const b = reqs[0] && JSON.parse(reqs[0].body)
    check(
      `[${label}] join-us payload has tag and fields`,
      b && b.tag === 'All Database (MM/YC Mirror)' && b['first-name'] === 'Ann' && b.phone === '+15555550123'
    )
    check(
      `[${label}] join-us ${expectOk ? 'success' : 'fail'} shown`,
      await vis(page, `[data-component=join-us-form] .w-form-${expectOk ? 'done' : 'fail'}`)
    )
    check(
      `[${label}] join-us errors cleared`,
      (await page.$$eval('[data-component=join-us-form] .validation-error', (e) => e.length)) === 0
    )
    check(
      `[${label}] no page errors`,
      errors.filter((e) => !/Submit fetch error|status of 500/.test(e)).length === 0,
      JSON.stringify(errors)
    )
    await browser.close()

    // join-us: programmatic/native submit is routed to the data-webhook, never the form action
    ;({ browser, page, reqs, errors } = await run(reply))
    await page.fill('[name=first-name]', 'Ann')
    await page.fill('[name=last-name]', 'Lee')
    await page.fill('[data-component=join-us-form] [name=email]', 'ann@example.com')
    await page.fill('[name=phone]', '+15555550123')
    await page.evaluate(() => document.getElementById('wf-form-Join-Us').requestSubmit())
    await page.waitForTimeout(800)
    check(
      `[${label}] join-us native submit goes to data-webhook once`,
      reqs.length === 1 && reqs[0].url.endsWith('/JOINUS') && page.url() === base,
      JSON.stringify(reqs.map((r) => r.url))
    )
    await browser.close()
  }
  server.close()
  console.log(failures ? `${failures} FAILED` : 'ALL PASSED')
  process.exit(failures ? 1 : 0)
})()
