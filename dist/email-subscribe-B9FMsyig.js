import {
  b as t,
  a as e,
  h as a,
  c as o,
  i as s,
  q as r,
  e as i,
  p as l,
  f as n,
  g as c,
  j as f,
  r as m,
} from './isEmail-CUiamTXh.js'
function u(u) {
  ;(u.forEach ? u : [u]).forEach((u) => {
    const d = u.dataset.webhook || 'https://hook.us2.make.com/k96lr6zofh8eoy6mvchfk3qvjj5ru7zu',
      y = u.dataset.tag,
      h = u.querySelector('.w-form-done'),
      p = u.querySelector('.w-form-fail'),
      v = u.querySelector('form')
    v &&
      t(u, v, async (t) => {
        const q = e(u)
        if (q)
          try {
            a(p)
            const e = v.querySelector('input[name="email"]'),
              q = e ? e.value.trim() : ''
            if ((o(u), !s(q))) {
              const t = document.createElement('div')
              return (
                (t.className = 'validation-error'),
                (t.textContent = 'Enter a valid email address'),
                Object.assign(t.style, {
                  position: 'absolute',
                  top: '100%',
                  left: '0',
                  color: 'red',
                  fontSize: '0.875rem',
                }),
                (u.style.position = 'relative'),
                u.appendChild(t),
                void (e && (r(e, t), e.focus()))
              )
            }
            const S = t?.querySelector('.button_text') || t?.firstChild,
              b = S?.textContent || 'Submit'
            t && i(t)
            try {
              ;(await l(d, { email: q, tag: y }), n(v), c(h))
            } catch (t) {
              f(p)
            } finally {
              t && m(t, b)
            }
          } finally {
            q()
          }
      })
  })
}
export { u as default }
