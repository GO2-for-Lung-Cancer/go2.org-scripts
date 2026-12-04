function e(t) {
  if (!t) return []
  if (t?.el || t?.element) {
    return e(t.el ?? t.element)
  }
  return (n = t) instanceof NodeList || n instanceof HTMLCollection || Array.isArray(n) ? Array.from(t) : [t]
  var n
}
function t(e) {
  if (!(e instanceof HTMLElement)) return
  if ('true' === e.dataset?.fuBound || 'true' === e.getAttribute('data-fu-bound')) return
  e.dataset ? (e.dataset.fuBound = 'true') : e.setAttribute('data-fu-bound', 'true')
  const t = e.dataset?.campaignId ?? e.getAttribute('data-campaign-id') ?? 'FUNFTWMRGBN',
    n = e.querySelectorAll('input[name="donation-amount"][type="radio"]')
  ;(n.length > 0 && !Array.from(n).some((e) => e.checked) && ((n[0].checked = !0), n[0].value),
    n.forEach((e) => {
      e.addEventListener('change', () => {
        r = !1
      })
    }))
  const a = e.querySelector("[data-donation-form='other']")
  e.addEventListener('submit', (n) => {
    n.preventDefault()
    const a = new FormData(e)
    e.querySelectorAll('[data-original-name]').forEach((e) => {
      ;((e.name = e.dataset.originalName), delete e.dataset.originalName)
    })
    const o = a.get('recurring') ?? 'once',
      u = a.get('donation-amount') ?? a.get('amount') ?? a.get('donation_amount'),
      i = (function (e) {
        if (null == e) return null
        const t = String(e),
          n = Number(t.replace(/[^\d]/g, ''))
        return Number.isFinite(n) && n > 0 ? n : null
      })(u),
      c = i ?? 25
    if ('function' != typeof FundraiseUp?.openCheckout) return void FundraiseUp
    const d = { recurring: o }
    ;(!r && c && (d.amount = c), FundraiseUp.openCheckout(t, { donation: d }))
  })
  let r = !1
  a &&
    a.addEventListener('click', (t) => {
      ;(t.preventDefault(), (r = !0))
      e.querySelectorAll('input[name="donation-amount"][type="radio"]').forEach((e) => {
        e.checked = !1
      })
      const n = e.querySelector('input[name="amount"]') || e.querySelector('input[name="donation_amount"]')
      n && (n.value = '')
    })
}
function n(n) {
  const a = e(n)
  ;(a.length, a.forEach(t))
}
export { n as default }
