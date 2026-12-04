import { h as e, s as t, i as r, c as o, d as a, e as i, j as n, r as s, f as l, g as d } from './isEmail-CUiamTXh.js'
import { i as f } from './isEmpty-CRI6FbOv.js'
import { i as c } from './isMobilePhone-DLiJwUU7.js'
function m(m) {
  ;(m.forEach ? m : [m]).forEach((m) => {
    const p = m.dataset.webhook || 'https://hook.us2.make.com/x3fm8t3nor5poc4ij7purslvicjo9sxr',
      u = Array.from(m.querySelectorAll('[data-form="step"]')),
      h = m.querySelector('[data-helpline-form="ticket-id-field"]'),
      y = m.querySelector('.w-form-done'),
      b = m.querySelector('.w-form-fail'),
      w = m.querySelector('form')
    ;(h && ((h.disabled = !0), (h.type = 'hidden')),
      u.forEach((e, t) => {
        0 !== t && e.classList.add('hide')
      }),
      m.addEventListener('click', async (m) => {
        const x = m.target,
          E = x.closest('[data-form="next-btn"]'),
          S = x.closest('[data-form="submit-btn"]'),
          v = x.closest('.button_text')
        if (E || (v && E)) {
          e(b)
          const l = E.closest('[data-form="step"]')
          if (!l) return
          const d = Array.from(w?.children || []).indexOf(l)
          if (-1 === d) return
          const m = await t(l),
            y = []
          if (0 === d) {
            ;(f(m['HelpLine-Name'] || '') &&
              y.push({
                fieldName: 'HelpLine-Name',
                error: 'Enter your full name',
                appendAt: '.multi-form14_field-wrapper',
              }),
              r(m['HelpLine-Email'] || '') ||
                y.push({
                  fieldName: 'HelpLine-Email',
                  error: 'Enter a valid email address (example: name@email.com)',
                  appendAt: '.multi-form14_field-wrapper',
                }))
            const e = m['HelpLine-Phone'] || ''
            c(e, 'any') ||
              y.push({
                fieldName: 'HelpLine-Phone',
                error: 'Enter a valid phone number (include area code)',
                appendAt: '.multi-form14_field-wrapper',
              })
          }
          if ((o(l), y.length > 0)) return void a(y, l)
          const x = E.querySelector('.button_text') || E.firstChild,
            S = x?.textContent || 'Next'
          ;(i(E),
            fetch(p, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(m) })
              .then((e) => {
                if (!e.ok) throw new Error(`HTTP error! status: ${e.status}`)
                return e.json()
              })
              .then((e) => {
                ;(h && (h.value = e?.ticket || e || ''), l.classList.add('hide'))
                const t = d + 1
                t < u.length && u[t].classList.remove('hide')
              })
              .catch((e) => {
                n(b)
              })
              .finally(() => {
                s(E, S)
              }))
        }
        if (S || (v && S)) {
          ;(m.preventDefault(), m.stopImmediatePropagation(), e(b))
          const r = S.closest('[data-form="step"]')
          if (!r) return
          if (-1 === Array.from(w?.children || []).indexOf(r)) return
          const f = await t(r),
            c = []
          if ((o(r), c.length > 0)) return void a(c, r)
          const u = S.querySelector('.button_text') || S.firstChild,
            x = u?.textContent || 'Submit'
          ;(i(S),
            (f['ticket-id'] = h.value),
            fetch(p, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(f) })
              .then((e) => {
                if (!e.ok) throw new Error('Submission failed')
                return e.json()
              })
              .then((e) => {
                ;(l(w), d(y))
              })
              .catch((e) => {
                n(b)
              })
              .finally(() => {
                s(S, x)
              }))
        }
      }))
  })
}
export { m as default }
