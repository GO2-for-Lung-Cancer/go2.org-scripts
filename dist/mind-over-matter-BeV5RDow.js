import {
  k as e,
  h as o,
  s as t,
  i as r,
  c as a,
  d as n,
  e as i,
  f as l,
  g as c,
  j as m,
  r as s,
} from './isEmail-CUiamTXh.js'
import { i as p } from './isEmpty-CRI6FbOv.js'
import { i as d } from './isMobilePhone-DLiJwUU7.js'
import { i as u } from './isPostalCode-DZ3J8wI7.js'
function f(f) {
  ;(f.forEach ? f : [f]).forEach((f) => {
    const h = f.dataset.webhook || 'https://hook.us2.make.com/ax5pllsfmf5zl2lwfprq5og2locrkmyi',
      y = f.querySelector('.w-form-done'),
      b = f.querySelector('.w-form-fail'),
      w = f.querySelector('form')
    ;(e({
      context: f,
      selectId: 'connection-to-lung-cancer',
      otherValue: 'other-connection',
      fieldName: 'other-connection-to-cancer',
      labelName: 'Specify other connection',
      placeholder: 'Specify your connection to lung cancer',
    }),
      e({
        context: f,
        selectId: 'hear-about-mom',
        otherValue: 'other-way',
        fieldName: 'hear-about-mom-other',
        labelName: 'How did you hear about GO2',
        placeholder: 'Specify how did you hear about GO2',
      }),
      f.addEventListener('click', async (e) => {
        const f = e.target,
          S = f.closest('[data-form="submit-btn"]'),
          g = f.closest('.button_text')
        if (S || (g && S)) {
          ;(e.preventDefault(), e.stopImmediatePropagation(), o(b))
          const f = await t(w),
            g = []
          ;(p(f['full-name'] || '') &&
            g.push({ fieldName: 'full-name', error: 'Enter your full name.', appendAt: '.multi-form14_field-wrapper' }),
            r(f.email || '') ||
              g.push({
                fieldName: 'email',
                error: 'Enter a valid email address (example: name@email.com)',
                appendAt: '.multi-form14_field-wrapper',
              }))
          const N = f.phone || ''
          if (
            (d(N, 'any') ||
              g.push({
                fieldName: 'phone',
                error: 'Enter a valid phone number (digits only, include area code)',
                appendAt: '.multi-form14_field-wrapper',
              }),
            u(String(f?.['zip-code'] || ''), 'any') ||
              g.push({
                fieldName: 'zip-code',
                error: 'Enter a valid ZIP or postal code',
                appendAt: '.multi-form14_field-wrapper',
              }),
            'other-connection-to-cancer' in f &&
              p(f['other-connection-to-cancer'] || '') &&
              g.push({
                fieldName: 'other-connection-to-cancer',
                error: 'Tell us your connection to lung cancer',
                appendAt: '.multi-form14_field-wrapper',
              }),
            'hear-about-mom-other' in f &&
              p(f['hear-about-mom-other'] || '') &&
              g.push({
                fieldName: 'hear-about-mom-other',
                error: 'Tell us how you heard about GO2',
                appendAt: '.multi-form14_field-wrapper',
              }),
            a(w),
            g.length > 0)
          )
            return void n(g)
          const E = S.querySelector('.button_text') || S.firstChild,
            x = E?.textContent || 'Submit'
          ;(i(S),
            fetch(h, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(f) })
              .then((e) => {
                if (!e.ok) throw new Error('Submission failed')
                return e.json()
              })
              .then((e) => {
                ;(l(w), c(y))
              })
              .catch((e) => {
                m(b)
              })
              .finally(() => {
                s(S, x)
              }))
        }
      }))
  })
}
export { f as default }
