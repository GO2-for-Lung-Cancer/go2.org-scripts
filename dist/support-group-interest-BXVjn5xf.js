import {
  k as e,
  l as t,
  n as r,
  h as a,
  s as o,
  i as n,
  c as i,
  d as s,
  e as l,
  j as c,
  r as d,
  f as u,
  g as p,
} from './isEmail-CUiamTXh.js'
import { i as f } from './isEmpty-CRI6FbOv.js'
import { i as m } from './isPostalCode-DZ3J8wI7.js'
function h(h) {
  ;(h.forEach ? h : [h]).forEach((h) => {
    const y = h.dataset.webhook || 'https://hook.us2.make.com/eyhunqogl9rgad784tzw3qf0klx5vusm',
      g = Array.from(h.querySelectorAll('[data-form="step"]')),
      S = h.querySelector('#id'),
      w = h.querySelector('.w-form-done'),
      b = h.querySelector('.w-form-fail'),
      v = h.querySelector('form')
    ;(S && ((S.disabled = !0), (S.type = 'hidden')),
      e({
        context: h,
        selectId: 'connection-to-lung-cancer',
        otherValue: 'other-connection',
        fieldName: 'other-connection-to-lung-cancer',
        labelName: 'Specify other connection to lung cancer',
        placeholder: 'Specify here',
      }),
      t({
        context: h,
        checkboxGroup: 'interests',
        otherValue: 'Other interests',
        fieldName: 'other-interests',
        labelName: 'Specify other interests',
        placeholder: 'Specify here',
        wrapperClass: 'multi-form14_field-wrapper',
      }),
      r({ context: h, selectId: 'copy-of-building-community-guide', dependentValue: 'Wants a copy via Mail' }),
      g.forEach((e, t) => {
        0 !== t && e.classList.add('hide')
      }),
      h.addEventListener('click', async (e) => {
        const t = e.target,
          r = t.closest('[data-form="next-btn"]'),
          x = t.closest('[data-form="submit-btn"]'),
          N = t.closest('.button_text')
        if (r || (N && r)) {
          a(b)
          const e = r.closest('[data-form="step"]')
          if (!e) return
          const t = Array.from(v?.children || []).indexOf(e)
          if (-1 === t) return
          const u = await o(e),
            p = []
          if (0 === t)
            (f(u['first-name'] || '') &&
              p.push({
                fieldName: 'first-name',
                error: 'Enter your first name',
                appendAt: '.multi-form14_field-wrapper',
              }),
              f(u['last-name'] || '') &&
                p.push({
                  fieldName: 'last-name',
                  error: 'Enter your last name',
                  appendAt: '.multi-form14_field-wrapper',
                }),
              n(u.email || '') ||
                p.push({
                  fieldName: 'email',
                  error: 'Enter a valid email address (example: name@email.com)',
                  appendAt: '.multi-form14_field-wrapper',
                }))
          if ((i(e), p.length > 0)) return void s(p, e)
          const m = r.querySelector('.button_text') || r.firstChild,
            h = m?.textContent || 'Next'
          ;(l(r),
            fetch(y, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(u) })
              .then((e) => {
                if (!e.ok) throw new Error(`HTTP error! status: ${e.status}`)
                return e.text()
              })
              .then((e) => {
                try {
                  return JSON.parse(e)
                } catch {
                  return { id: e.trim() }
                }
              })
              .then((r) => {
                ;(S && (S.value = r.id), e.classList.add('hide'))
                const a = t + 1
                a < g.length && g[a].classList.remove('hide')
              })
              .catch((e) => {
                c(b)
              })
              .finally(() => {
                d(r, h)
              }))
        }
        if (x || (N && x)) {
          ;(e.preventDefault(), e.stopImmediatePropagation(), a(b))
          const t = x.closest('[data-form="step"]')
          if (!t) return
          if (-1 === Array.from(v?.children || []).indexOf(t)) return
          const r = await o(h),
            n = []
          ;('other-connection-to-lung-cancer' in r &&
            f(r['other-connection-to-lung-cancer'] || '') &&
            n.push({
              fieldName: 'other-connection-to-lung-cancer',
              error: 'Tell us your conection to long cancer',
              appendAt: '.multi-form14_field-wrapper',
            }),
            'other-interests' in r &&
              f(r['other-interests'] || '') &&
              n.push({
                fieldName: 'other-interests',
                error: 'Tell us what are your interests',
                appendAt: '.multi-form14_field-wrapper',
              }))
          const g =
              'true' === t.querySelector('#street-address').closest('[data-depends-on]').getAttribute('data-active'),
            N = r['street-address'] ?? ''
          g &&
            f(N) &&
            n.push({
              fieldName: 'street-address',
              error: 'Enter a valid street address',
              appendAt: '.multi-form14_field-wrapper',
            })
          const A = 'true' === t.querySelector('#city').closest('[data-depends-on]').getAttribute('data-active'),
            E = r.city ?? ''
          A &&
            f(E) &&
            n.push({ fieldName: 'city', error: 'Enter a valid city name', appendAt: '.multi-form14_field-wrapper' })
          const q = 'true' === t.querySelector('#zip-code').closest('[data-depends-on]').getAttribute('data-active'),
            _ = r['zip-code'] ?? ''
          if (
            (q &&
              !m(String(_), 'any') &&
              n.push({
                fieldName: 'zip-code',
                error: 'Enter a valid ZIP or postal code',
                appendAt: '.multi-form14_field-wrapper',
              }),
            i(t),
            n.length > 0)
          )
            return void s(n, t)
          'Wants a copy via Mail' != document.querySelector('#copy-of-building-community-guide').value &&
            (delete r['street-address'], delete r.city, delete r.state, delete r['zip-code'])
          const k = x.querySelector('.button_text') || x.firstChild,
            O = k?.textContent || 'Submit'
          ;(l(x),
            (r.id = S.value),
            fetch(y, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(r) })
              .then((e) => {
                if (!e.ok) throw new Error('Submission failed')
                return e.text()
              })
              .then((e) => {
                try {
                  return JSON.parse(e)
                } catch {
                  return e
                }
              })
              .then(() => {
                ;(u(v), p(w))
              })
              .catch((e) => {
                c(b)
              })
              .finally(() => {
                d(x, O)
              }))
        }
      }))
  })
}
export { h as default }
