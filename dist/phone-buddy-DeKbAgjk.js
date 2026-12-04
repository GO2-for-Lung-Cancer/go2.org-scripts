import {
  k as e,
  l as t,
  h as r,
  s as a,
  i as o,
  c as i,
  d as n,
  e as d,
  j as l,
  r as s,
  f as h,
  g as f,
} from './isEmail-CUiamTXh.js'
import { i as m } from './isEmpty-CRI6FbOv.js'
import { i as u } from './isMobilePhone-DLiJwUU7.js'
import { i as p } from './isPostalCode-DZ3J8wI7.js'
function c(c) {
  ;(c.forEach ? c : [c]).forEach((c) => {
    const y = c.dataset.webhook || 'https://hook.us2.make.com/kkvr63k2dtf7sgpx5n2alylvmgf2qvd5',
      b = Array.from(c.querySelectorAll('[data-form="step"]')),
      w = c.querySelector('[data-phone-buddy-form="ticket-id-field"]'),
      O = c.querySelector('.w-form-done'),
      g = c.querySelector('.w-form-fail'),
      P = c.querySelector('form')
    ;(w && ((w.disabled = !0), (w.type = 'hidden')),
      e({
        context: c,
        selectId: 'Cancer-type',
        otherValue: 557,
        fieldName: 'Other-cancer-type',
        labelName: 'Specify other type of lung cancer',
        placeholder: 'Specify here',
      }),
      e({
        context: c,
        selectId: 'How-did-you-heard-about-us',
        otherValue: 98,
        fieldName: 'Other-way-of-hearing-about-GO2',
        labelName: 'Describe other way of hearing about GO2',
        placeholder: 'Specify here',
      }),
      t({
        context: c,
        checkboxGroup: 'Phone-Buddy-Treatment',
        otherValue: 8,
        fieldName: 'Other-treatment',
        labelName: 'Specify treatment',
        placeholder: 'Specify here',
        wrapperClass: 'multi-form14_field-wrapper',
      }),
      b.forEach((e, t) => {
        0 !== t && e.classList.add('hide')
      }),
      c.addEventListener('click', async (e) => {
        const t = e.target,
          c = t.closest('[data-form="next-btn"]'),
          S = t.closest('[data-form="submit-btn"]'),
          N = t.closest('.button_text')
        if (c || (N && c)) {
          r(g)
          const e = c.closest('[data-form="step"]')
          if (!e) return
          const t = Array.from(P?.children || []).indexOf(e)
          if (-1 === t) return
          const h = await a(e),
            f = []
          if (0 === t) {
            ;(m(h['Phone-Buddy-First-Name'] || '') &&
              f.push({
                fieldName: 'Phone-Buddy-First-Name',
                error: 'Enter your first name',
                appendAt: '.multi-form14_field-wrapper',
              }),
              m(h['Phone-Buddy-Last-Name'] || '') &&
                f.push({
                  fieldName: 'Phone-Buddy-Last-Name',
                  error: 'Enter your last name',
                  appendAt: '.multi-form14_field-wrapper',
                }),
              o(h['Phone-Buddy-Email'] || '') ||
                f.push({
                  fieldName: 'Phone-Buddy-Email',
                  error: 'Enter a valid email address (example: name@email.com)',
                  appendAt: '.multi-form14_field-wrapper',
                }))
            const e = h['Phone-Buddy-Phone'] || ''
            u(e, 'any') ||
              f.push({
                fieldName: 'Phone-Buddy-Phone',
                error: 'Enter a valid phone number (include area code)',
                appendAt: '.multi-form14_field-wrapper',
              })
          }
          if ((i(e), f.length > 0)) return void n(f, e)
          const p = c.querySelector('.button_text') || c.firstChild,
            O = p?.textContent || 'Next'
          ;(d(c),
            fetch(y, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(h) })
              .then((e) => {
                if (!e.ok) throw new Error(`HTTP error! status: ${e.status}`)
                return e.json()
              })
              .then((r) => {
                ;(w && (w.value = r?.ticket || r || ''), e.classList.add('hide'))
                const a = t + 1
                a < b.length && b[a].classList.remove('hide')
              })
              .catch((e) => {
                l(g)
              })
              .finally(() => {
                s(c, O)
              }))
        }
        if (S || (N && S)) {
          ;(e.preventDefault(), e.stopImmediatePropagation(), r(g))
          const t = S.closest('[data-form="step"]')
          if (!t) return
          if (-1 === Array.from(P?.children || []).indexOf(t)) return
          const o = await a(t),
            u = []
          if (
            (p(String(o?.['Phone-Buddy-Zip-Code'] || ''), 'any') ||
              u.push({
                fieldName: 'Phone-Buddy-Zip-Code',
                error: 'Enter a valid ZIP or postal code',
                appendAt: '.multi-form14_field-wrapper',
              }),
            'Other-cancer-type' in o &&
              m(o['Other-cancer-type'] || '') &&
              u.push({
                fieldName: 'Other-cancer-type',
                error: 'Tell us what type of cancer you have',
                appendAt: '.multi-form14_field-wrapper',
              }),
            'Other-treatment' in o &&
              m(o['Other-treatment'] || '') &&
              u.push({
                fieldName: 'Other-treatment',
                error: 'Specify the treatment you received',
                appendAt: '.multi-form14_field-wrapper',
              }),
            'Other-way-of-hearing-about-GO2' in o &&
              m(o['Other-way-of-hearing-about-GO2'] || '') &&
              u.push({
                fieldName: 'Other-way-of-hearing-about-GO2',
                error: 'Describe how you heard about GO2',
                appendAt: '.multi-form14_field-wrapper',
              }),
            i(t),
            u.length > 0)
          )
            return void n(u, t)
          const c = S.querySelector('.button_text') || S.firstChild,
            b = c?.textContent || 'Submit'
          ;(d(S), (o['ticket-id'] = w.value))
          let N = o['Phone-Buddy-Message'] || ''
          let k = ''
          ;([
            { key: 'Phone-Buddy-Treatment', label: 'Treatment' },
            { key: 'Other-treatment', label: 'Other treatment' },
            { key: 'How-did-you-heard-about-us', label: 'How did you hear about GO2?' },
            { key: 'Other-way-of-hearing-about-GO2', label: 'Other way of hearing about GO2' },
          ].forEach((e) => {
            if (o.hasOwnProperty(e.key)) {
              const t = o[e.key]
              let r = ''
              ;(Array.isArray(t) && t.length > 0
                ? (r = t.join(', '))
                : 'string' == typeof t && '' !== t.trim()
                  ? (r = t)
                  : null != t && '' !== t.toString().trim() && (r = t.toString()),
                r && (k += `<br><strong>${e.label}:</strong> ${r}`))
            }
          }),
            k && (N = N.trim() ? `${N.trim()}.<br>${k.trim()}` : k.trim()),
            (o['Phone-Buddy-Message'] = N),
            fetch(y, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(o) })
              .then((e) => {
                if (!e.ok) throw new Error('Submission failed')
                return e.json()
              })
              .then((e) => {
                ;(h(P), f(O))
              })
              .catch((e) => {
                l(g)
              })
              .finally(() => {
                s(S, b)
              }))
        }
      }))
  })
}
export { c as default }
