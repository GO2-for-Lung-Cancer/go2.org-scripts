async function e(e) {
  if (!e || 'function' != typeof e.querySelectorAll)
    throw new TypeError('serializeInputs expects a DOM element as the root')
  const t = Array.from(e.querySelectorAll('input, select, textarea')).reduce((e, t) => {
      const n = t.name
      return n ? ((e[n] || (e[n] = [])).push(t), e) : e
    }, {}),
    n = (e) => {
      if ('' === e) return null
      const t = Number(e)
      return Number.isFinite(t) ? t : e
    },
    r = (e) =>
      new Promise((t, n) => {
        const r = new FileReader()
        ;((r.onload = () => {
          const n = r.result,
            a = 'string' == typeof n ? n.indexOf(',') : -1,
            i = -1 === a ? n : n.slice(a + 1)
          t({ name: e.name, type: e.type, size: e.size, lastModified: e.lastModified, content: i })
        }),
          (r.onerror = () => n(new Error('Failed to read file'))),
          r.readAsDataURL(e))
      }),
    a = {}
  for (const e in t) {
    const i = t[e],
      o = i[0],
      l = (o.tagName || '').toLowerCase(),
      s = (o.type || '').toLowerCase()
    if ('select' !== l)
      if ('file' !== s)
        if ('checkbox' !== s) {
          if ('radio' === s) {
            const t = i.find((e) => e.checked)
            a[e] = t ? t.value : null
            continue
          }
          'number' !== s && 'range' !== s
            ? 1 === i.length
              ? (a[e] = i[0].value)
              : (a[e] = i.map((e) => e.value))
            : 1 === i.length
              ? (a[e] = n(i[0].value))
              : (a[e] = i.map((e) => n(e.value)))
        } else if (i.length > 1) a[e] = i.filter((e) => e.checked).map((e) => e.value)
        else {
          const t = i[0],
            n = t.hasAttribute('value')
          a[e] = n ? (t.checked ? t.value : null) : !!t.checked
        }
      else if (1 === i.length) {
        const t = i[0],
          n = t.files ? Array.from(t.files) : []
        t.multiple ? (a[e] = await Promise.all(n.map((e) => r(e)))) : (a[e] = n.length ? await r(n[0]) : null)
      } else
        a[e] = await Promise.all(
          i.map(async (e) => {
            const t = e.files ? Array.from(e.files) : []
            return e.multiple ? await Promise.all(t.map((e) => r(e))) : t.length ? await r(t[0]) : null
          })
        )
    else if (1 === i.length) {
      const t = i[0]
      t.multiple ? (a[e] = Array.from(t.selectedOptions).map((e) => e.value)) : (a[e] = t.value)
    } else
      a[e] = i.map((e) =>
        'select' === (e.tagName || '').toLowerCase() && e.multiple
          ? Array.from(e.selectedOptions).map((e) => e.value)
          : e.value
      )
  }
  return a
}
function t({ context: e, selectId: t, otherValue: n, fieldName: a, labelName: i, placeholder: o }) {
  if (!(e && e instanceof HTMLElement)) return
  const l = e.querySelector(`#${t}`)
  if (!l) return
  const s = () => {
    const t = l.value,
      s = e.querySelector(`#${a}`)
    if (t === n.toString()) {
      if (!s) {
        const e = r(a, i, o),
          t = l.closest('.multi-form14_field-wrapper')
        t && t.after(e)
      }
    } else if (s) {
      const e = s.closest('.multi-form14_field-wrapper')
      e && e.remove()
    }
  }
  ;(l.addEventListener('change', s), s())
}
function n({
  context: e,
  checkboxGroup: t,
  otherValue: n,
  fieldName: a,
  labelName: i,
  placeholder: o,
  wrapperClass: l = 'multi-form14_field-wrapper',
}) {
  if (!(e && e instanceof HTMLElement)) return
  const s = e.querySelector(`input[name="${t}"][value="${n}"]`)
  if (!s) return
  const c = () => {
    const t = e.querySelector(`#${a}`)
    if (s.checked) {
      if (!t) {
        const e = r(a, i, o),
          t = s.closest(`.${l}`)
        t && t.after(e)
      }
    } else if (t) {
      const e = t.closest('.multi-form14_field-wrapper')
      e && e.remove()
    }
  }
  ;(s.addEventListener('change', c), c())
}
function r(e, t, n) {
  const r = document.createElement('div')
  r.className = 'multi-form14_field-wrapper'
  const a = document.createElement('label')
  ;((a.htmlFor = e), (a.className = 'form_field-label'), (a.textContent = t))
  const i = document.createElement('input')
  return (
    (i.className = 'form_input2 w-input'),
    (i.maxLength = 256),
    (i.name = e),
    (i.dataset.name = e),
    (i.placeholder = n),
    (i.type = 'text'),
    (i.id = e),
    (i.required = !0),
    r.appendChild(a),
    r.appendChild(i),
    r
  )
}
function a({ context: e, selectId: t, dependentValue: n }) {
  if (!(e && e instanceof Element)) return
  const r = e.querySelector(`#${t}`)
  if (!(r && r instanceof HTMLSelectElement)) return
  const a = () => {
    const t = r.value === n
    e.querySelectorAll(`[data-depends-on="${n}"]`).forEach((e) => {
      t
        ? (e.classList.remove('hide'), e.setAttribute('data-active', 'true'))
        : (e.classList.add('hide'), e.setAttribute('data-active', 'false'))
    })
  }
  ;(a(), r.addEventListener('change', a))
}
function i(e) {
  const t = e instanceof Element ? e : document
  t.querySelectorAll('.validation-error').forEach((e) => {
    ;(!(function (e, t) {
      if (!t) return
      e.querySelectorAll('[aria-describedby]').forEach((e) => {
        const n = e.getAttribute('aria-describedby').split(/\s+/).filter(Boolean)
        if (!n.includes(t)) return
        const r = n.filter((e) => e !== t)
        ;(r.length ? e.setAttribute('aria-describedby', r.join(' ')) : e.removeAttribute('aria-describedby'),
          e.removeAttribute('aria-invalid'))
      })
    })(t, e.id),
      e.remove())
  })
}
let o = 0
function l(e, t) {
  ;(t.id || (t.id = 'validation-error-' + ++o), e.setAttribute('aria-invalid', 'true'))
  const n = (e.getAttribute('aria-describedby') || '').split(/\s+/).filter(Boolean)
  ;(n.includes(t.id) || n.push(t.id), e.setAttribute('aria-describedby', n.join(' ')))
}
function s(e, t) {
  const n = t instanceof HTMLElement ? t : document
  if (!Array.isArray(e)) return
  i(n)
  let r = null
  ;(e.forEach(({ fieldName: e, error: t, appendAt: a }) => {
    if (!e || !t) return
    const i = n.querySelector(
      `[name="${((o = e), 'undefined' != typeof CSS && 'function' == typeof CSS.escape ? CSS.escape(o) : o)}"]`
    )
    var o
    if (!i) return
    const s = document.createElement('div')
    if (((s.className = 'validation-error'), (s.style.color = 'red'), (s.textContent = t), l(i, s), r || (r = i), a)) {
      const e = i.closest(a)
      if (!e || !n.contains(e)) return
      e.appendChild(s)
    } else {
      const e = i.closest('.multi-form14_field-wrapper')
      ;(e && n.contains(e) ? e : i).insertAdjacentElement('afterend', s)
    }
  }),
    r && 'function' == typeof r.focus && r.focus())
}
function c(e, t = 'Please wait...') {
  if (!e) return
  ;((e.disabled = !0), e.setAttribute('aria-disabled', 'true'), e.classList.add('disabled'))
  const n = e.querySelector('.button_text') || e.firstChild
  n && n.textContent && (n.textContent = t)
}
function u(e, t) {
  if (!e) return
  ;((e.disabled = !1), e.removeAttribute('aria-disabled'), e.classList.remove('disabled'))
  const n = e.querySelector('.button_text') || e.firstChild
  n && n.textContent && (n.textContent = t)
}
function f(e) {
  e && ((e.style.display = 'none'), e.setAttribute('aria-hidden', 'true'))
}
function d(e) {
  e &&
    ((e.style.display = 'block'),
    e.setAttribute('aria-hidden', 'false'),
    e.setAttribute('tabindex', '-1'),
    setTimeout(() => e.focus(), 50))
}
function m(e) {
  e &&
    ((e.style.display = 'block'),
    e.setAttribute('aria-hidden', 'false'),
    e.setAttribute('tabindex', '-1'),
    setTimeout(() => e.focus(), 50))
}
function p(e) {
  e && (e.classList.add('hide'), e.setAttribute('aria-hidden', 'true'))
}
async function b(e, t) {
  return (async function (e) {
    if (!e.ok) throw new Error(`Submission failed with HTTP ${e.status}`)
    const t = (await e.text()).trim()
    if (!t) return ''
    try {
      return JSON.parse(t)
    } catch {
      return t
    }
  })(await fetch(e, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(t) }))
}
function h(e) {
  return (
    !(!e || 'true' === e.dataset.busy) &&
    ((e.dataset.busy = 'true'),
    e.setAttribute('aria-busy', 'true'),
    () => {
      ;(delete e.dataset.busy, e.removeAttribute('aria-busy'))
    })
  )
}
function y(e, t, n) {
  ;(e.addEventListener('click', (t) => {
    const r = t.target.closest('[data-form="submit-btn"]')
    r && e.contains(r) && (t.preventDefault(), t.stopImmediatePropagation(), n(r))
  }),
    t.addEventListener('submit', (t) => {
      ;(t.preventDefault(), t.stopImmediatePropagation(), n(e.querySelector('[data-form="submit-btn"]')))
    }))
}
function _(e) {
  if (null == e) throw new TypeError('Expected a string but received a '.concat(e))
  if ('String' !== e.constructor.name)
    throw new TypeError('Expected a string but received a '.concat(e.constructor.name))
}
function x(e) {
  return '[object RegExp]' === Object.prototype.toString.call(e)
}
function g(e, t) {
  for (var n = 0; n < t.length; n++) {
    var r = t[n]
    if (e === r || (x(r) && r.test(e))) return !0
  }
  return !1
}
function v(e) {
  return (
    (v =
      'function' == typeof Symbol && 'symbol' == typeof Symbol.iterator
        ? function (e) {
            return typeof e
          }
        : function (e) {
            return e && 'function' == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype
              ? 'symbol'
              : typeof e
          }),
    v(e)
  )
}
function w(e, t) {
  var n, r
  ;(_(e), 'object' === v(t) ? ((n = t.min || 0), (r = t.max)) : ((n = arguments[1]), (r = arguments[2])))
  var a = encodeURI(e).split(/%..|./).length - 1
  return a >= n && (void 0 === r || a <= r)
}
function F() {
  var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
    t = arguments.length > 1 ? arguments[1] : void 0
  for (var n in t) void 0 === e[n] && (e[n] = t[n])
  return e
}
var A = {
  require_tld: !0,
  allow_underscores: !1,
  allow_trailing_dot: !1,
  allow_numeric_tld: !1,
  allow_wildcard: !1,
  ignore_max_length: !1,
}
function S(e) {
  return (
    (S =
      'function' == typeof Symbol && 'symbol' == typeof Symbol.iterator
        ? function (e) {
            return typeof e
          }
        : function (e) {
            return e && 'function' == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype
              ? 'symbol'
              : typeof e
          }),
    S(e)
  )
}
var E = '(?:[0-9]|[1-9][0-9]|1[0-9][0-9]|2[0-4][0-9]|25[0-5])',
  $ = '('.concat(E, '[.]){3}').concat(E),
  C = new RegExp('^'.concat($, '$')),
  q = '(?:[0-9a-fA-F]{1,4})',
  L = new RegExp(
    '^(' +
      '(?:'.concat(q, ':){7}(?:').concat(q, '|:)|') +
      '(?:'.concat(q, ':){6}(?:').concat($, '|:').concat(q, '|:)|') +
      '(?:'.concat(q, ':){5}(?::').concat($, '|(:').concat(q, '){1,2}|:)|') +
      '(?:'.concat(q, ':){4}(?:(:').concat(q, '){0,1}:').concat($, '|(:').concat(q, '){1,3}|:)|') +
      '(?:'.concat(q, ':){3}(?:(:').concat(q, '){0,2}:').concat($, '|(:').concat(q, '){1,4}|:)|') +
      '(?:'.concat(q, ':){2}(?:(:').concat(q, '){0,3}:').concat($, '|(:').concat(q, '){1,5}|:)|') +
      '(?:'.concat(q, ':){1}(?:(:').concat(q, '){0,4}:').concat($, '|(:').concat(q, '){1,6}|:)|') +
      '(?::((?::'.concat(q, '){0,5}:').concat($, '|(?::').concat(q, '){1,7}|:))') +
      ')(%[0-9a-zA-Z.]{1,})?$'
  )
function k(e) {
  var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}
  _(e)
  var n = ('object' === S(t) ? t.version : arguments[1]) || ''
  return n
    ? '4' === n.toString()
      ? C.test(e)
      : '6' === n.toString() && L.test(e)
    : k(e, { version: 4 }) || k(e, { version: 6 })
}
var D = {
    allow_display_name: !1,
    allow_underscores: !1,
    require_display_name: !1,
    allow_utf8_local_part: !0,
    require_tld: !0,
    blacklisted_chars: '',
    ignore_max_length: !1,
    host_blacklist: [],
    host_whitelist: [],
  },
  N = /^([^\x00-\x1F\x7F-\x9F\cX]+)</i,
  T = /^[a-z\d!#\$%&'\*\+\-\/=\?\^_`{\|}~]+$/i,
  j = /^[a-z\d]+$/,
  z = /^([\s\x01-\x08\x0b\x0c\x0e-\x1f\x7f\x21\x23-\x5b\x5d-\x7e]|(\\[\x01-\x09\x0b\x0c\x0d-\x7f]))*$/i,
  O = /^[a-z\d!#\$%&'\*\+\-\/=\?\^_`{\|}~\u00A1-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF]+$/i,
  P =
    /^([\s\x01-\x08\x0b\x0c\x0e-\x1f\x7f\x21\x23-\x5b\x5d-\x7e\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF]|(\\[\x01-\x09\x0b\x0c\x0d-\x7f\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF]))*$/i
function M(e, t) {
  if ((_(e), (t = F(t, D)).require_display_name || t.allow_display_name)) {
    var n = e.match(N)
    if (n) {
      var r = n[1]
      if (
        ((e = e.replace(r, '').replace(/(^<|>$)/g, '')),
        r.endsWith(' ') && (r = r.slice(0, -1)),
        !(function (e) {
          var t = e.replace(/^"(.+)"$/, '$1')
          if (!t.trim()) return !1
          if (/[\.";<>]/.test(t)) {
            if (t === e) return !1
            if (t.split('"').length !== t.split('\\"').length) return !1
          }
          return !0
        })(r))
      )
        return !1
    } else if (t.require_display_name) return !1
  }
  if (!t.ignore_max_length && e.length > 254) return !1
  var a = e.split('@'),
    i = a.pop(),
    o = i.toLowerCase()
  if (t.host_blacklist.length > 0 && g(o, t.host_blacklist)) return !1
  if (t.host_whitelist.length > 0 && !g(o, t.host_whitelist)) return !1
  var l = a.join('@')
  if (t.domain_specific_validation && ('gmail.com' === o || 'googlemail.com' === o)) {
    var s = (l = l.toLowerCase()).split('+')[0]
    if (!w(s.replace(/\./g, ''), { min: 6, max: 30 })) return !1
    for (var c = s.split('.'), u = 0; u < c.length; u++) if (!j.test(c[u])) return !1
  }
  if (!(!1 !== t.ignore_max_length || (w(l, { max: 64 }) && w(i, { max: 254 })))) return !1
  if (
    !(function (e, t) {
      ;(_(e),
        (t = F(t, A)).allow_trailing_dot && '.' === e[e.length - 1] && (e = e.substring(0, e.length - 1)),
        !0 === t.allow_wildcard && 0 === e.indexOf('*.') && (e = e.substring(2)))
      var n = e.split('.'),
        r = n[n.length - 1]
      if (t.require_tld) {
        if (n.length < 2) return !1
        if (
          !t.allow_numeric_tld &&
          !/^([a-z\u00A1-\u00A8\u00AA-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF]{2,}|xn[a-z0-9-]{2,})$/i.test(r)
        )
          return !1
        if (/\s/.test(r)) return !1
      }
      return (
        !(!t.allow_numeric_tld && /^\d+$/.test(r)) &&
        n.every(function (e) {
          return !(
            (e.length > 63 && !t.ignore_max_length) ||
            !/^[a-z_\u00a1-\uffff0-9-]+$/i.test(e) ||
            /[\uff01-\uff5e]/.test(e) ||
            /^-|-$/.test(e) ||
            (!t.allow_underscores && /_/.test(e))
          )
        })
      )
    })(i, {
      require_tld: t.require_tld,
      ignore_max_length: t.ignore_max_length,
      allow_underscores: t.allow_underscores,
    })
  ) {
    if (!t.allow_ip_domain) return !1
    if (!k(i)) {
      if (!i.startsWith('[') || !i.endsWith(']')) return !1
      var f = i.slice(1, -1)
      if (0 === f.length || !k(f)) return !1
    }
  }
  if (t.blacklisted_chars && -1 !== l.search(new RegExp('['.concat(t.blacklisted_chars, ']+'), 'g'))) return !1
  if ('"' === l[0] && '"' === l[l.length - 1])
    return ((l = l.slice(1, l.length - 1)), t.allow_utf8_local_part ? P.test(l) : z.test(l))
  for (var d = t.allow_utf8_local_part ? O : T, m = l.split('.'), p = 0; p < m.length; p++) if (!d.test(m[p])) return !1
  return !0
}
export {
  h as a,
  y as b,
  i as c,
  s as d,
  c as e,
  p as f,
  m as g,
  f as h,
  M as i,
  d as j,
  t as k,
  n as l,
  _ as m,
  a as n,
  F as o,
  b as p,
  l as q,
  u as r,
  e as s,
}
