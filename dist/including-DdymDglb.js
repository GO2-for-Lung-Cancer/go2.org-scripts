import { h as e, s as t, i as a, c as o, d as r, e as n, f as i, g as s, j as l, r as m } from './isEmail-CUiamTXh.js'
import { i as d } from './isEmpty-CRI6FbOv.js'
import { i as c } from './isMobilePhone-DLiJwUU7.js'
function u(u) {
  ;(u.forEach ? u : [u]).forEach((u) => {
    const f = u.dataset.webhook || 'https://hook.us2.make.com/vt23go8uc23q8emcv6jc3nqriswhtnyr',
      p = u.querySelector('.w-form-done'),
      h = u.querySelector('.w-form-fail'),
      y = u.querySelector('form')
    u.addEventListener('click', async (u) => {
      const g = u.target,
        w = g.closest('[data-form="submit-btn"]'),
        E = g.closest('.button_text')
      if (w || (E && w)) {
        ;(u.preventDefault(), u.stopImmediatePropagation(), e(h))
        const g = await t(y),
          E = []
        ;(d(g['Including-GO2-Name'] || '') &&
          E.push({
            fieldName: 'Including-GO2-Name',
            error: 'Enter your full name.',
            appendAt: '.multi-form14_field-wrapper',
          }),
          a(g['Including-GO2-Email'] || '') ||
            E.push({
              fieldName: 'Including-GO2-Email',
              error: 'Enter a valid email address (example: name@email.com)',
              appendAt: '.multi-form14_field-wrapper',
            }))
        const b = g['Including-GO2-Phone'] || ''
        if (
          (c(b, 'any') ||
            E.push({
              fieldName: 'Including-GO2-Phone',
              error: 'Enter a valid phone number (digits only, include area code)',
              appendAt: '.multi-form14_field-wrapper',
            }),
          o(y),
          E.length > 0)
        )
          return void r(E)
        const v = w.querySelector('.button_text') || w.firstChild,
          O = v?.textContent || 'Submit'
        ;(n(w),
          fetch(f, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(g) })
            .then((e) => {
              if (!e.ok) throw new Error('Submission failed')
              return e.json()
            })
            .then((e) => {
              ;(i(y), s(p))
            })
            .catch((e) => {
              l(h)
            })
            .finally(() => {
              m(w, O)
            }))
      }
    })
  })
}
export { u as default }
