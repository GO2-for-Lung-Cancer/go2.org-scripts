import {
  k as e,
  l as t,
  h as r,
  s as o,
  i as a,
  c as n,
  d as i,
  e as l,
  j as d,
  r as u,
  f as s,
  g as h,
} from './isEmail-CUiamTXh.js'
import { i as f } from './isEmpty-CRI6FbOv.js'
import { i as m } from './isMobilePhone-DLiJwUU7.js'
import { i as c } from './isPostalCode-DZ3J8wI7.js'
function p(p) {
  ;(p.forEach ? p : [p]).forEach((p) => {
    const y = p.dataset.webhook || 'https://hook.us2.make.com/vpc32gcapub110y6fye9o46a8nnlw7fq',
      b = Array.from(p.querySelectorAll('[data-form="step"]')),
      w = p.querySelector('[data-volunteer-phone-buddy-form="ticket-id-field"]'),
      O = p.querySelector('.w-form-done'),
      g = p.querySelector('.w-form-fail'),
      V = p.querySelector('form')
    ;(w && ((w.disabled = !0), (w.type = 'hidden')),
      e({
        context: p,
        selectId: 'Volunteer-Cancer-type',
        otherValue: 557,
        fieldName: 'Other-cancer-type',
        labelName: 'Specify other type of lung cancer',
        placeholder: 'Specify here',
      }),
      e({
        context: p,
        selectId: 'Volunteer-How-did-you-heard-about-us',
        otherValue: 98,
        fieldName: 'Volunteer-Other-way-of-hearing-about-GO2',
        labelName: 'Describe other way of hearing about GO2',
        placeholder: 'Specify here',
      }),
      t({
        context: p,
        checkboxGroup: 'Volunteer-Phone-Buddy-Treatment',
        otherValue: 8,
        fieldName: 'Volunteer-Other-treatment',
        labelName: 'Specify treatment',
        placeholder: 'Specify here',
        wrapperClass: 'multi-form14_field-wrapper',
      }),
      b.forEach((e, t) => {
        0 !== t && e.classList.add('hide')
      }),
      p.addEventListener('click', async (e) => {
        const t = e.target,
          p = t.closest('[data-form="next-btn"]'),
          P = t.closest('[data-form="submit-btn"]'),
          S = t.closest('.button_text')
        if (p || (S && p)) {
          r(g)
          const e = p.closest('[data-form="step"]')
          if (!e) return
          const t = Array.from(V?.children || []).indexOf(e)
          if (-1 === t) return
          const s = await o(e),
            h = []
          if (0 === t) {
            ;(f(s['Volunteer-Phone-Buddy-Name'] || '') &&
              h.push({
                fieldName: 'Volunteer-Phone-Buddy-Name',
                error: 'Enter your full name',
                appendAt: '.multi-form14_field-wrapper',
              }),
              a(s['Volunteer-Phone-Buddy-Email'] || '') ||
                h.push({
                  fieldName: 'Volunteer-Phone-Buddy-Email',
                  error: 'Enter a valid email address (example: name@email.com)',
                  appendAt: '.multi-form14_field-wrapper',
                }))
            const e = s['Volunteer-Phone-Buddy-Phone'] || ''
            m(e, 'any') ||
              h.push({
                fieldName: 'Volunteer-Phone-Buddy-Phone',
                error: 'Enter a valid phone number (include area code)',
                appendAt: '.multi-form14_field-wrapper',
              })
          }
          if ((n(e), h.length > 0)) return void i(h, e)
          const c = p.querySelector('.button_text') || p.firstChild,
            O = c?.textContent || 'Next'
          ;(l(p),
            fetch(y, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(s) })
              .then((e) => {
                if (!e.ok) throw new Error(`HTTP error! status: ${e.status}`)
                return e.json()
              })
              .then((r) => {
                ;(w && (w.value = r?.ticket || r || ''), e.classList.add('hide'))
                const o = t + 1
                o < b.length && b[o].classList.remove('hide')
              })
              .catch((e) => {
                d(g)
              })
              .finally(() => {
                u(p, O)
              }))
        }
        if (P || (S && P)) {
          ;(e.preventDefault(), e.stopImmediatePropagation(), r(g))
          const t = P.closest('[data-form="step"]')
          if (!t) return
          if (-1 === Array.from(V?.children || []).indexOf(t)) return
          const a = await o(t),
            m = []
          if (
            (c(String(a?.['Volunteer-Phone-Buddy-Zip-Code'] || ''), 'any') ||
              m.push({
                fieldName: 'Volunteer-Phone-Buddy-Zip-Code',
                error: 'Enter a valid ZIP or postal code',
                appendAt: '.multi-form14_field-wrapper',
              }),
            'Other-cancer-type' in a &&
              f(a['Other-cancer-type'] || '') &&
              m.push({
                fieldName: 'Other-cancer-type',
                error: 'Tell us what type of cancer you have',
                appendAt: '.multi-form14_field-wrapper',
              }),
            'Volunteer-Other-treatment' in a &&
              f(a['Volunteer-Other-treatment'] || '') &&
              m.push({
                fieldName: 'Volunteer-Other-treatment',
                error: 'Specify the treatment you received',
                appendAt: '.multi-form14_field-wrapper',
              }),
            'Volunteer-Other-way-of-hearing-about-GO2' in a &&
              f(a['Volunteer-Other-way-of-hearing-about-GO2'] || '') &&
              m.push({
                fieldName: 'Volunteer-Other-way-of-hearing-about-GO2',
                error: 'Describe how you heard about GO2',
                appendAt: '.multi-form14_field-wrapper',
              }),
            n(t),
            m.length > 0)
          )
            return void i(m, t)
          const p = P.querySelector('.button_text') || P.firstChild,
            b = p?.textContent || 'Submit'
          ;(l(P), (a['ticket-id'] = w.value))
          let S = a['Interest-in-becoming-a-Phone-Buddy'] || ''
          let N = ''
          ;([
            { key: 'Volunteer-Phone-Buddy-Treatment', label: 'Treatment' },
            { key: 'Volunteer-Other-treatment', label: 'Other treatment' },
            { key: 'Volunteer-How-did-you-heard-about-us', label: 'How did you hear about GO2?' },
            { key: 'Volunteer-Other-way-of-hearing-about-GO2', label: 'Other way of hearing about GO2' },
          ].forEach((e) => {
            if (a.hasOwnProperty(e.key)) {
              const t = a[e.key]
              let r = ''
              ;(Array.isArray(t) && t.length > 0
                ? (r = t.join(', '))
                : 'string' == typeof t && '' !== t.trim()
                  ? (r = t)
                  : null != t && '' !== t.toString().trim() && (r = t.toString()),
                r && (N += `<br><strong>${e.label}:</strong> ${r}`))
            }
          }),
            N && (S = S.trim() ? `${S.trim()}.<br>${N.trim()}` : N.trim()),
            (a['Interest-in-becoming-a-Phone-Buddy'] = S),
            fetch(y, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(a) })
              .then((e) => {
                if (!e.ok) throw new Error('Submission failed')
                return e.json()
              })
              .then((e) => {
                ;(s(V), h(O))
              })
              .catch((e) => {
                d(g)
              })
              .finally(() => {
                u(P, b)
              }))
        }
      }))
  })
}
export { p as default }
