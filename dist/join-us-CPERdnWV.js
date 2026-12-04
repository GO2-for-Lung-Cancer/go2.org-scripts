import {
  b as e,
  a,
  h as r,
  s as t,
  i,
  c as o,
  d as s,
  e as m,
  p as l,
  f as n,
  g as f,
  j as p,
  r as d,
} from './isEmail-CUiamTXh.js'
import { i as u } from './isEmpty-CRI6FbOv.js'
import { i as c } from './isMobilePhone-DLiJwUU7.js'
function h(h) {
  ;(h.forEach ? h : [h]).forEach((h) => {
    const y = h.dataset.webhook || 'https://hook.us2.make.com/k96lr6zofh8eoy6mvchfk3qvjj5ru7zu',
      w = h.querySelector('.w-form-done'),
      E = h.querySelector('.w-form-fail'),
      b = h.querySelector('form')
    b &&
      e(h, b, async (e) => {
        const j = a(h)
        if (j)
          try {
            r(E)
            const a = await t(b),
              h = []
            if (
              (u((a['first-name'] || '').trim()) &&
                h.push({
                  fieldName: 'first-name',
                  error: 'Enter your first name.',
                  appendAt: '.multi-form14_field-wrapper',
                }),
              u((a['last-name'] || '').trim()) &&
                h.push({
                  fieldName: 'last-name',
                  error: 'Enter your last name.',
                  appendAt: '.multi-form14_field-wrapper',
                }),
              i((a.email || '').trim()) ||
                h.push({
                  fieldName: 'email',
                  error: 'Enter a valid email address (example: name@email.com)',
                  appendAt: '.multi-form14_field-wrapper',
                }),
              c(a.phone || '', 'any') ||
                h.push({
                  fieldName: 'phone',
                  error: 'Enter a valid phone number (digits only, include area code)',
                  appendAt: '.multi-form14_field-wrapper',
                }),
              o(b),
              h.length > 0)
            )
              return void s(h, b)
            const j = e?.querySelector('.button_text') || e?.firstChild,
              v = j?.textContent || 'Submit'
            e && m(e)
            try {
              ;(await l(y, { ...a, tag: 'All Database (MM/YC Mirror)' }), n(b), f(w))
            } catch (e) {
              p(E)
            } finally {
              e && d(e, v)
            }
          } finally {
            j()
          }
      })
  })
}
export { h as default }
