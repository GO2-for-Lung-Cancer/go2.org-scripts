import {
  k as e,
  n as t,
  h as n,
  s as o,
  i as r,
  c as a,
  d as i,
  e as c,
  f as l,
  g as d,
  j as s,
  r as p,
} from './isEmail-CUiamTXh.js'
import { i as m } from './isEmpty-CRI6FbOv.js'
function f(f) {
  ;(f.forEach ? f : [f]).forEach((f) => {
    const u = f.dataset.webhook || 'https://hook.us2.make.com/8obr35mtbmpo6xdqasiq9ythue5h2s2g',
      h = f.querySelector('.w-form-done'),
      y = f.querySelector('.w-form-fail'),
      g = f.querySelector('form')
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
        selectId: 'cancer-type',
        otherValue: 'other-type',
        fieldName: 'other-cancer-type',
        labelName: 'Other cancer type',
        placeholder: 'Specify type of cancer',
      }),
      t({ context: f, selectId: 'diagnosed', dependentValue: 'is-diagnosed' }))
    const E = document.getElementById('photo-files'),
      b = document.getElementById('files-list')
    let v = []
    function w() {
      ;((b.innerHTML = ''),
        v.forEach((e, t) => {
          const n = document.createElement('div'),
            o = document.createElement('button')
          ;((o.textContent = '(remove)'),
            (o.type = 'button'),
            o.addEventListener('click', () => {
              ;(v.splice(t, 1),
                (function () {
                  const e = new DataTransfer()
                  ;(v.forEach((t) => e.items.add(t)), (E.files = e.files))
                })(),
                w())
            }),
            (n.textContent = `${e.name} `),
            n.appendChild(o),
            b.appendChild(n))
        }))
    }
    ;(E.addEventListener('click', () => {
      ;((b.innerHTML = ''), (v = []))
    }),
      E.addEventListener('change', () => {
        const e = Array.from(E.files)
        if (0 === e.length) return
        ;((b.innerHTML = ''), (v = []))
        let t = 0
        e.forEach((n) => {
          const o = new FileReader()
          ;(o.addEventListener('load', () => {
            ;(t++, v.push(n), t === e.length && w())
          }),
            o.addEventListener('error', () => {
              alert(`Error loading ${n.name}`)
            }),
            o.readAsDataURL(n))
        })
      }),
      f.addEventListener('click', async (e) => {
        const t = e.target,
          E = t.closest('[data-form="submit-btn"]'),
          b = t.closest('.button_text')
        if (E || (b && E)) {
          ;(e.preventDefault(), e.stopImmediatePropagation(), n(y))
          const t = await o(g),
            b = []
          ;(m(t['full-name'] || '') &&
            b.push({ fieldName: 'full-name', error: 'Enter your full name.', appendAt: '.multi-form14_field-wrapper' }),
            r(t.email || '') ||
              b.push({
                fieldName: 'email',
                error: 'Enter a valid email address (example: name@email.com)',
                appendAt: '.multi-form14_field-wrapper',
              }),
            m(t.city || '') &&
              b.push({ fieldName: 'city', error: 'Enter a valid city name', appendAt: '.multi-form14_field-wrapper' }),
            'other-connection-to-cancer' in t &&
              m(t['other-connection-to-cancer'] || '') &&
              b.push({
                fieldName: 'other-connection-to-cancer',
                error: 'Tell us your connection to lung cancer',
                appendAt: '.multi-form14_field-wrapper',
              }),
            m(t.experience || '') &&
              b.push({
                fieldName: 'experience',
                error: 'Please tell us your experience with lung cancer.',
                appendAt: '.multi-form14_field-wrapper',
              }))
          const v =
              'true' === f.querySelector('#diagnosis-date').closest('[data-depends-on]').getAttribute('data-active'),
            w = t['diagnosis-date'] ?? ''
          if (
            (v &&
              m(w) &&
              b.push({
                fieldName: 'diagnosis-date',
                error: 'Enter the diangosis date',
                appendAt: '.multi-form14_field-wrapper',
              }),
            a(g),
            b.length > 0)
          )
            return void i(b)
          ;('is-diagnosed' != document.querySelector('#diagnosed').value &&
            (delete t['cancer-type'],
            delete t['cancer-stage'],
            delete t['diagnosis-date'],
            delete t['other-cancer-type']),
            delete t['photo-files-old'])
          const x = E.querySelector('.button_text') || E.firstChild,
            S = x?.textContent || 'Submit'
          ;(c(E),
            fetch(u, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(t) })
              .then((e) => {
                if (!e.ok) throw new Error('Submission failed')
                return e.json()
              })
              .then((e) => {
                ;(l(g), d(h))
              })
              .catch((e) => {
                s(y)
              })
              .finally(() => {
                p(E, S)
              }))
        }
      }))
  })
}
export { f as default }
