function e(e) {
  const t = e.querySelector('.content28_sidebar-heading'),
    n = e.querySelector('.content28_link-content'),
    i = e.querySelector('.content28_accordion-icon')
  if (!t || !n) return
  const s = window.matchMedia('(max-width: 991px)')
  let a = !1
  function o(e) {
    i && (i.style.transform = e)
  }
  function r() {
    ;((n.style.maxHeight = n.scrollHeight + 'px'),
      requestAnimationFrame(() => {
        ;((n.style.maxHeight = '0px'), n.classList.remove('is-open'))
      }),
      o('rotate(180deg)'),
      t.classList.remove('is-open'),
      t.setAttribute('aria-expanded', 'false'))
  }
  function c(e) {
    ;(e.stopPropagation(),
      n.classList.contains('is-open')
        ? r()
        : (n.classList.add('is-open'),
          (n.style.maxHeight = n.scrollHeight + 'px'),
          o('rotate(0deg)'),
          t.classList.add('is-open'),
          t.setAttribute('aria-expanded', 'true')))
  }
  function d(e) {
    'Enter' === e.key || ' ' === e.key
      ? (e.preventDefault(), c(e))
      : 'Escape' === e.key && n.classList.contains('is-open') && r()
  }
  function l(e) {
    !n.classList.contains('is-open') || n.contains(e.target) || t.contains(e.target) || r()
  }
  function u() {
    s.matches
      ? a ||
        (t.addEventListener('click', c),
        t.addEventListener('keydown', d),
        document.addEventListener('click', l),
        t.setAttribute('role', 'button'),
        t.setAttribute('tabindex', '0'),
        t.setAttribute('aria-controls', n.id),
        t.setAttribute('aria-expanded', n.classList.contains('is-open') ? 'true' : 'false'),
        (a = !0))
      : a &&
        (t.removeEventListener('click', c),
        t.removeEventListener('keydown', d),
        document.removeEventListener('click', l),
        ['role', 'tabindex', 'aria-controls', 'aria-expanded'].forEach((e) => t.removeAttribute(e)),
        (a = !1),
        (n.style.maxHeight = ''),
        o(''),
        n.classList.remove('is-open'),
        t.classList.remove('is-open'))
  }
  ;(n.id || (n.id = 'toc-content-' + Math.random().toString(36).slice(2, 8)),
    u(),
    s.addEventListener ? s.addEventListener('change', u) : s.addListener && s.addListener(u))
}
export { e as default }
