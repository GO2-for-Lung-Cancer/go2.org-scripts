const e =
  'position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0'
function t(t, n, a, r = '%') {
  if (!t || !a || !a.length) return
  const d = t.nextElementSibling
  d && d.dataset && 'true' === d.dataset.chartText && d.remove()
  const i = document.createElement('div')
  if (((i.dataset.chartText = 'true'), (i.style.cssText = e), n)) {
    const e = document.createElement('p')
    ;((e.textContent = n), i.appendChild(e))
  }
  const c = document.createElement('ul')
  ;(a.forEach((e) => {
    const t = document.createElement('li'),
      n = String(e.label),
      a = n.includes(String(e.value)) ? n : n + ': ' + e.value + r
    if (e.url) {
      const n = document.createElement('a')
      ;((n.href = e.url), (n.textContent = a), t.appendChild(n))
    } else t.textContent = a
    c.appendChild(t)
  }),
    i.appendChild(c),
    t.setAttribute('aria-hidden', 'true'),
    t.insertAdjacentElement('afterend', i))
}
export { e as V, t as d }
