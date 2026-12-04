import { s as e } from './style-inject.es-BnTDb6vU.js'
function t(e) {
  return null !== e && 'object' == typeof e && 'constructor' in e && e.constructor === Object
}
function i(e = {}, s = {}) {
  const r = ['__proto__', 'constructor', 'prototype']
  Object.keys(s)
    .filter((e) => r.indexOf(e) < 0)
    .forEach((r) => {
      void 0 === e[r] ? (e[r] = s[r]) : t(s[r]) && t(e[r]) && Object.keys(s[r]).length > 0 && i(e[r], s[r])
    })
}
const s = {
  body: {},
  addEventListener() {},
  removeEventListener() {},
  activeElement: { blur() {}, nodeName: '' },
  querySelector: () => null,
  querySelectorAll: () => [],
  getElementById: () => null,
  createEvent: () => ({ initEvent() {} }),
  createElement: () => ({ children: [], childNodes: [], style: {}, setAttribute() {}, getElementsByTagName: () => [] }),
  createElementNS: () => ({}),
  importNode: () => null,
  location: { hash: '', host: '', hostname: '', href: '', origin: '', pathname: '', protocol: '', search: '' },
}
function r() {
  const e = 'undefined' != typeof document ? document : {}
  return (i(e, s), e)
}
const n = {
  document: s,
  navigator: { userAgent: '' },
  location: { hash: '', host: '', hostname: '', href: '', origin: '', pathname: '', protocol: '', search: '' },
  history: { replaceState() {}, pushState() {}, go() {}, back() {} },
  CustomEvent: function () {
    return this
  },
  addEventListener() {},
  removeEventListener() {},
  getComputedStyle: () => ({ getPropertyValue: () => '' }),
  Image() {},
  Date() {},
  screen: {},
  setTimeout() {},
  clearTimeout() {},
  matchMedia: () => ({}),
  requestAnimationFrame: (e) => ('undefined' == typeof setTimeout ? (e(), null) : setTimeout(e, 0)),
  cancelAnimationFrame(e) {
    'undefined' != typeof setTimeout && clearTimeout(e)
  },
}
function a() {
  const e = 'undefined' != typeof window ? window : {}
  return (i(e, n), e)
}
function o(e, t = 0) {
  return setTimeout(e, t)
}
function l() {
  return Date.now()
}
function d(e, t = 'x') {
  const i = a()
  let s, r, n
  const o = (function (e) {
    const t = a()
    let i
    return (
      t.getComputedStyle && (i = t.getComputedStyle(e, null)),
      !i && e.currentStyle && (i = e.currentStyle),
      i || (i = e.style),
      i
    )
  })(e)
  return (
    i.WebKitCSSMatrix
      ? ((r = o.transform || o.webkitTransform),
        r.split(',').length > 6 &&
          (r = r
            .split(', ')
            .map((e) => e.replace(',', '.'))
            .join(', ')),
        (n = new i.WebKitCSSMatrix('none' === r ? '' : r)))
      : ((n =
          o.MozTransform ||
          o.OTransform ||
          o.MsTransform ||
          o.msTransform ||
          o.transform ||
          o.getPropertyValue('transform').replace('translate(', 'matrix(1, 0, 0, 1,')),
        (s = n.toString().split(','))),
    'x' === t && (r = i.WebKitCSSMatrix ? n.m41 : 16 === s.length ? parseFloat(s[12]) : parseFloat(s[4])),
    'y' === t && (r = i.WebKitCSSMatrix ? n.m42 : 16 === s.length ? parseFloat(s[13]) : parseFloat(s[5])),
    r || 0
  )
}
function p(e) {
  return (
    'object' == typeof e && null !== e && e.constructor && 'Object' === Object.prototype.toString.call(e).slice(8, -1)
  )
}
function c(e) {
  return 'undefined' != typeof window && void 0 !== window.HTMLElement
    ? e instanceof HTMLElement
    : e && (1 === e.nodeType || 11 === e.nodeType)
}
function u(...e) {
  const t = Object(e[0])
  for (let i = 1; i < e.length; i += 1) {
    const s = e[i]
    if (null != s && !c(s)) {
      const e = Object.keys(Object(s)).filter((e) => '__proto__' !== e && 'constructor' !== e && 'prototype' !== e)
      for (let i = 0, r = e.length; i < r; i += 1) {
        const r = e[i],
          n = Object.getOwnPropertyDescriptor(s, r)
        void 0 !== n &&
          n.enumerable &&
          (p(t[r]) && p(s[r])
            ? s[r].__swiper__
              ? (t[r] = s[r])
              : u(t[r], s[r])
            : !p(t[r]) && p(s[r])
              ? ((t[r] = {}), s[r].__swiper__ ? (t[r] = s[r]) : u(t[r], s[r]))
              : (t[r] = s[r]))
      }
    }
  }
  return t
}
function f(e, t, i) {
  e.style.setProperty(t, i)
}
function m({ swiper: e, targetPosition: t, side: i }) {
  const s = a(),
    r = -e.translate
  let n,
    o = null
  const l = e.params.speed
  ;((e.wrapperEl.style.scrollSnapType = 'none'), s.cancelAnimationFrame(e.cssModeFrameID))
  const d = t > r ? 'next' : 'prev',
    p = (e, t) => ('next' === d && e >= t) || ('prev' === d && e <= t),
    c = () => {
      ;((n = new Date().getTime()), null === o && (o = n))
      const a = Math.max(Math.min((n - o) / l, 1), 0),
        d = 0.5 - Math.cos(a * Math.PI) / 2
      let u = r + d * (t - r)
      if ((p(u, t) && (u = t), e.wrapperEl.scrollTo({ [i]: u }), p(u, t)))
        return (
          (e.wrapperEl.style.overflow = 'hidden'),
          (e.wrapperEl.style.scrollSnapType = ''),
          setTimeout(() => {
            ;((e.wrapperEl.style.overflow = ''), e.wrapperEl.scrollTo({ [i]: u }))
          }),
          void s.cancelAnimationFrame(e.cssModeFrameID)
        )
      e.cssModeFrameID = s.requestAnimationFrame(c)
    }
  c()
}
function h(e, t = '') {
  const i = a(),
    s = [...e.children]
  return (
    i.HTMLSlotElement && e instanceof HTMLSlotElement && s.push(...e.assignedElements()),
    t ? s.filter((e) => e.matches(t)) : s
  )
}
function g(e) {
  try {
    return
  } catch (e) {}
}
function v(e, t = []) {
  const i = document.createElement(e)
  return (
    i.classList.add(
      ...(Array.isArray(t)
        ? t
        : (function (e = '') {
            return e
              .trim()
              .split(' ')
              .filter((e) => !!e.trim())
          })(t))
    ),
    i
  )
}
function w(e, t) {
  return a().getComputedStyle(e, null).getPropertyValue(t)
}
function b(e) {
  let t,
    i = e
  if (i) {
    for (t = 0; null !== (i = i.previousSibling); ) 1 === i.nodeType && (t += 1)
    return t
  }
}
function y(e, t) {
  const i = []
  let s = e.parentElement
  for (; s; ) (t ? s.matches(t) && i.push(s) : i.push(s), (s = s.parentElement))
  return i
}
function S(e, t, i) {
  const s = a()
  return (
    e['width' === t ? 'offsetWidth' : 'offsetHeight'] +
    parseFloat(s.getComputedStyle(e, null).getPropertyValue('width' === t ? 'margin-right' : 'margin-top')) +
    parseFloat(s.getComputedStyle(e, null).getPropertyValue('width' === t ? 'margin-left' : 'margin-bottom'))
  )
}
function T(e) {
  return (Array.isArray(e) ? e : [e]).filter((e) => !!e)
}
function x(e, t = '') {
  'undefined' != typeof trustedTypes
    ? (e.innerHTML = trustedTypes.createPolicy('html', { createHTML: (e) => e }).createHTML(t))
    : (e.innerHTML = t)
}
let E, M, C
function P() {
  return (
    E ||
      (E = (function () {
        const e = a(),
          t = r()
        return {
          smoothScroll: t.documentElement && t.documentElement.style && 'scrollBehavior' in t.documentElement.style,
          touch: !!('ontouchstart' in e || (e.DocumentTouch && t instanceof e.DocumentTouch)),
        }
      })()),
    E
  )
}
function L(e = {}) {
  return (
    M ||
      (M = (function ({ userAgent: e } = {}) {
        const t = P(),
          i = a(),
          s = i.navigator.platform,
          r = e || i.navigator.userAgent,
          n = { ios: !1, android: !1 },
          o = i.screen.width,
          l = i.screen.height,
          d = r.match(/(Android);?[\s\/]+([\d.]+)?/)
        let p = r.match(/(iPad)(?!\1).*OS\s([\d_]+)/)
        const c = r.match(/(iPod)(.*OS\s([\d_]+))?/),
          u = !p && r.match(/(iPhone\sOS|iOS)\s([\d_]+)/),
          f = 'Win32' === s
        let m = 'MacIntel' === s
        return (
          !p &&
            m &&
            t.touch &&
            [
              '1024x1366',
              '1366x1024',
              '834x1194',
              '1194x834',
              '834x1112',
              '1112x834',
              '768x1024',
              '1024x768',
              '820x1180',
              '1180x820',
              '810x1080',
              '1080x810',
            ].indexOf(`${o}x${l}`) >= 0 &&
            ((p = r.match(/(Version)\/([\d.]+)/)), p || (p = [0, 1, '13_0_0']), (m = !1)),
          d && !f && ((n.os = 'android'), (n.android = !0)),
          (p || u || c) && ((n.os = 'ios'), (n.ios = !0)),
          n
        )
      })(e)),
    M
  )
}
function k() {
  return (
    C ||
      (C = (function () {
        const e = a(),
          t = L()
        let i = !1
        function s() {
          const t = e.navigator.userAgent.toLowerCase()
          return t.indexOf('safari') >= 0 && t.indexOf('chrome') < 0 && t.indexOf('android') < 0
        }
        if (s()) {
          const t = String(e.navigator.userAgent)
          if (t.includes('Version/')) {
            const [e, s] = t
              .split('Version/')[1]
              .split(' ')[0]
              .split('.')
              .map((e) => Number(e))
            i = e < 16 || (16 === e && s < 2)
          }
        }
        const r = /(iPhone|iPod|iPad).*AppleWebKit(?!.*Safari)/i.test(e.navigator.userAgent),
          n = s()
        return { isSafari: i || n, needPerspectiveFix: i, need3dFix: n || (r && t.ios), isWebView: r }
      })()),
    C
  )
}
var I = {
  on(e, t, i) {
    const s = this
    if (!s.eventsListeners || s.destroyed) return s
    if ('function' != typeof t) return s
    const r = i ? 'unshift' : 'push'
    return (
      e.split(' ').forEach((e) => {
        ;(s.eventsListeners[e] || (s.eventsListeners[e] = []), s.eventsListeners[e][r](t))
      }),
      s
    )
  },
  once(e, t, i) {
    const s = this
    if (!s.eventsListeners || s.destroyed) return s
    if ('function' != typeof t) return s
    function r(...i) {
      ;(s.off(e, r), r.__emitterProxy && delete r.__emitterProxy, t.apply(s, i))
    }
    return ((r.__emitterProxy = t), s.on(e, r, i))
  },
  onAny(e, t) {
    const i = this
    if (!i.eventsListeners || i.destroyed) return i
    if ('function' != typeof e) return i
    const s = t ? 'unshift' : 'push'
    return (i.eventsAnyListeners.indexOf(e) < 0 && i.eventsAnyListeners[s](e), i)
  },
  offAny(e) {
    const t = this
    if (!t.eventsListeners || t.destroyed) return t
    if (!t.eventsAnyListeners) return t
    const i = t.eventsAnyListeners.indexOf(e)
    return (i >= 0 && t.eventsAnyListeners.splice(i, 1), t)
  },
  off(e, t) {
    const i = this
    return !i.eventsListeners || i.destroyed
      ? i
      : i.eventsListeners
        ? (e.split(' ').forEach((e) => {
            void 0 === t
              ? (i.eventsListeners[e] = [])
              : i.eventsListeners[e] &&
                i.eventsListeners[e].forEach((s, r) => {
                  ;(s === t || (s.__emitterProxy && s.__emitterProxy === t)) && i.eventsListeners[e].splice(r, 1)
                })
          }),
          i)
        : i
  },
  emit(...e) {
    const t = this
    if (!t.eventsListeners || t.destroyed) return t
    if (!t.eventsListeners) return t
    let i, s, r
    ;('string' == typeof e[0] || Array.isArray(e[0])
      ? ((i = e[0]), (s = e.slice(1, e.length)), (r = t))
      : ((i = e[0].events), (s = e[0].data), (r = e[0].context || t)),
      s.unshift(r))
    return (
      (Array.isArray(i) ? i : i.split(' ')).forEach((e) => {
        ;(t.eventsAnyListeners &&
          t.eventsAnyListeners.length &&
          t.eventsAnyListeners.forEach((t) => {
            t.apply(r, [e, ...s])
          }),
          t.eventsListeners &&
            t.eventsListeners[e] &&
            t.eventsListeners[e].forEach((e) => {
              e.apply(r, s)
            }))
      }),
      t
    )
  },
}
const A = (e, t, i) => {
  t && !e.classList.contains(i) ? e.classList.add(i) : !t && e.classList.contains(i) && e.classList.remove(i)
}
const O = (e, t, i) => {
  t && !e.classList.contains(i) ? e.classList.add(i) : !t && e.classList.contains(i) && e.classList.remove(i)
}
const z = (e, t) => {
    if (!e || e.destroyed || !e.params) return
    const i = t.closest(e.isElement ? 'swiper-slide' : `.${e.params.slideClass}`)
    if (i) {
      let t = i.querySelector(`.${e.params.lazyPreloaderClass}`)
      ;(!t &&
        e.isElement &&
        (i.shadowRoot
          ? (t = i.shadowRoot.querySelector(`.${e.params.lazyPreloaderClass}`))
          : requestAnimationFrame(() => {
              i.shadowRoot &&
                ((t = i.shadowRoot.querySelector(`.${e.params.lazyPreloaderClass}`)),
                t && !t.lazyPreloaderManaged && t.remove())
            })),
        t && !t.lazyPreloaderManaged && t.remove())
    }
  },
  D = (e, t) => {
    if (!e.slides[t]) return
    const i = e.slides[t].querySelector('[loading="lazy"]')
    i && i.removeAttribute('loading')
  },
  G = (e) => {
    if (!e || e.destroyed || !e.params) return
    let t = e.params.lazyPreloadPrevNext
    const i = e.slides.length
    if (!i || !t || t < 0) return
    t = Math.min(t, i)
    const s = 'auto' === e.params.slidesPerView ? e.slidesPerViewDynamic() : Math.ceil(e.params.slidesPerView),
      r = e.activeIndex
    if (e.params.grid && e.params.grid.rows > 1) {
      const i = r,
        n = [i - t]
      return (
        n.push(...Array.from({ length: t }).map((e, t) => i + s + t)),
        void e.slides.forEach((t, i) => {
          n.includes(t.column) && D(e, i)
        })
      )
    }
    const n = r + s - 1
    if (e.params.rewind || e.params.loop)
      for (let s = r - t; s <= n + t; s += 1) {
        const t = ((s % i) + i) % i
        ;(t < r || t > n) && D(e, t)
      }
    else for (let s = Math.max(r - t, 0); s <= Math.min(n + t, i - 1); s += 1) s !== r && (s > n || s < r) && D(e, s)
  }
var _ = {
  updateSize: function () {
    const e = this
    let t, i
    const s = e.el
    ;((t = void 0 !== e.params.width && null !== e.params.width ? e.params.width : s.clientWidth),
      (i = void 0 !== e.params.height && null !== e.params.height ? e.params.height : s.clientHeight),
      (0 === t && e.isHorizontal()) ||
        (0 === i && e.isVertical()) ||
        ((t = t - parseInt(w(s, 'padding-left') || 0, 10) - parseInt(w(s, 'padding-right') || 0, 10)),
        (i = i - parseInt(w(s, 'padding-top') || 0, 10) - parseInt(w(s, 'padding-bottom') || 0, 10)),
        Number.isNaN(t) && (t = 0),
        Number.isNaN(i) && (i = 0),
        Object.assign(e, { width: t, height: i, size: e.isHorizontal() ? t : i })))
  },
  updateSlides: function () {
    const e = this
    function t(t, i) {
      return parseFloat(t.getPropertyValue(e.getDirectionLabel(i)) || 0)
    }
    const i = e.params,
      { wrapperEl: s, slidesEl: r, rtlTranslate: n, wrongRTL: a } = e,
      o = e.virtual && i.virtual.enabled,
      l = o ? e.virtual.slides.length : e.slides.length,
      d = h(r, `.${e.params.slideClass}, swiper-slide`),
      p = o ? e.virtual.slides.length : d.length
    let c = []
    const u = [],
      m = []
    let g = i.slidesOffsetBefore
    'function' == typeof g && (g = i.slidesOffsetBefore.call(e))
    let v = i.slidesOffsetAfter
    'function' == typeof v && (v = i.slidesOffsetAfter.call(e))
    const b = e.snapGrid.length,
      y = e.slidesGrid.length,
      T = e.size - g - v
    let x = i.spaceBetween,
      E = -g,
      M = 0,
      C = 0
    if (void 0 === T) return
    ;('string' == typeof x && x.indexOf('%') >= 0
      ? (x = (parseFloat(x.replace('%', '')) / 100) * T)
      : 'string' == typeof x && (x = parseFloat(x)),
      (e.virtualSize = -x - g - v),
      d.forEach((e) => {
        ;(n ? (e.style.marginLeft = '') : (e.style.marginRight = ''),
          (e.style.marginBottom = ''),
          (e.style.marginTop = ''))
      }),
      i.centeredSlides &&
        i.cssMode &&
        (f(s, '--swiper-centered-offset-before', ''), f(s, '--swiper-centered-offset-after', '')),
      i.cssMode && (f(s, '--swiper-slides-offset-before', `${g}px`), f(s, '--swiper-slides-offset-after', `${v}px`)))
    const P = i.grid && i.grid.rows > 1 && e.grid
    let L
    P ? e.grid.initSlides(d) : e.grid && e.grid.unsetSlides()
    const k =
      'auto' === i.slidesPerView &&
      i.breakpoints &&
      Object.keys(i.breakpoints).filter((e) => void 0 !== i.breakpoints[e].slidesPerView).length > 0
    for (let s = 0; s < p; s += 1) {
      L = 0
      const r = d[s]
      if (!r || (P && e.grid.updateSlide(s, r, d), 'none' !== w(r, 'display'))) {
        if (o && 'auto' === i.slidesPerView)
          (i.virtual.slidesPerViewAutoSlideSize && (L = i.virtual.slidesPerViewAutoSlideSize),
            L && r && (i.roundLengths && (L = Math.floor(L)), (r.style[e.getDirectionLabel('width')] = `${L}px`)))
        else if ('auto' === i.slidesPerView) {
          k && (r.style[e.getDirectionLabel('width')] = '')
          const s = getComputedStyle(r),
            n = r.style.transform,
            a = r.style.webkitTransform
          if ((n && (r.style.transform = 'none'), a && (r.style.webkitTransform = 'none'), i.roundLengths))
            L = e.isHorizontal() ? S(r, 'width') : S(r, 'height')
          else {
            const e = t(s, 'width'),
              i = t(s, 'padding-left'),
              n = t(s, 'padding-right'),
              a = t(s, 'margin-left'),
              o = t(s, 'margin-right'),
              l = s.getPropertyValue('box-sizing')
            if (l && 'border-box' === l) L = e + a + o
            else {
              const { clientWidth: t, offsetWidth: s } = r
              L = e + i + n + a + o + (s - t)
            }
          }
          ;(n && (r.style.transform = n), a && (r.style.webkitTransform = a), i.roundLengths && (L = Math.floor(L)))
        } else
          ((L = (T - (i.slidesPerView - 1) * x) / i.slidesPerView),
            i.roundLengths && (L = Math.floor(L)),
            r && (r.style[e.getDirectionLabel('width')] = `${L}px`))
        ;(r && (r.swiperSlideSize = L),
          m.push(L),
          i.centeredSlides
            ? ((E = E + L / 2 + M / 2 + x),
              0 === M && 0 !== s && (E = E - T / 2 - x),
              0 === s && (E = E - T / 2 - x),
              Math.abs(E) < 0.001 && (E = 0),
              i.roundLengths && (E = Math.floor(E)),
              C % i.slidesPerGroup === 0 && c.push(E),
              u.push(E))
            : (i.roundLengths && (E = Math.floor(E)),
              (C - Math.min(e.params.slidesPerGroupSkip, C)) % e.params.slidesPerGroup === 0 && c.push(E),
              u.push(E),
              (E = E + L + x)),
          (e.virtualSize += L + x),
          (M = L),
          (C += 1))
      }
    }
    if (
      ((e.virtualSize = Math.max(e.virtualSize, T) + v),
      n && a && ('slide' === i.effect || 'coverflow' === i.effect) && (s.style.width = `${e.virtualSize + x}px`),
      i.setWrapperSize && (s.style[e.getDirectionLabel('width')] = `${e.virtualSize + x}px`),
      P && e.grid.updateWrapperSize(L, c),
      !i.centeredSlides)
    ) {
      const t = 'auto' !== i.slidesPerView && i.slidesPerView % 1 != 0,
        s = i.snapToSlideEdge && !i.loop && ('auto' === i.slidesPerView || t)
      let r = c.length
      if (s) {
        let e
        if ('auto' === i.slidesPerView) {
          e = 1
          let t = 0
          for (let i = m.length - 1; i >= 0 && ((t += m[i] + (i < m.length - 1 ? x : 0)), t <= T); i -= 1)
            e = m.length - i
        } else e = Math.floor(i.slidesPerView)
        r = Math.max(p - e, 0)
      }
      const n = []
      for (let t = 0; t < c.length; t += 1) {
        let a = c[t]
        ;(i.roundLengths && (a = Math.floor(a)), s ? t <= r && n.push(a) : c[t] <= e.virtualSize - T && n.push(a))
      }
      ;((c = n), Math.floor(e.virtualSize - T) - Math.floor(c[c.length - 1]) > 1 && (s || c.push(e.virtualSize - T)))
    }
    if (o && i.loop) {
      const t = m[0] + x
      if (i.slidesPerGroup > 1) {
        const s = Math.ceil((e.virtual.slidesBefore + e.virtual.slidesAfter) / i.slidesPerGroup),
          r = t * i.slidesPerGroup
        for (let e = 0; e < s; e += 1) c.push(c[c.length - 1] + r)
      }
      for (let s = 0; s < e.virtual.slidesBefore + e.virtual.slidesAfter; s += 1)
        (1 === i.slidesPerGroup && c.push(c[c.length - 1] + t), u.push(u[u.length - 1] + t), (e.virtualSize += t))
    }
    if ((0 === c.length && (c = [0]), 0 !== x)) {
      const t = e.isHorizontal() && n ? 'marginLeft' : e.getDirectionLabel('marginRight')
      d.filter((e, t) => !(i.cssMode && !i.loop) || t !== d.length - 1).forEach((e) => {
        e.style[t] = `${x}px`
      })
    }
    if (i.centeredSlides && i.centeredSlidesBounds) {
      let e = 0
      ;(m.forEach((t) => {
        e += t + (x || 0)
      }),
        (e -= x))
      const t = e > T ? e - T : 0
      c = c.map((e) => (e <= 0 ? -g : e > t ? t + v : e))
    }
    if (i.centerInsufficientSlides) {
      let e = 0
      if (
        (m.forEach((t) => {
          e += t + (x || 0)
        }),
        (e -= x),
        e < T)
      ) {
        const t = (T - e) / 2
        ;(c.forEach((e, i) => {
          c[i] = e - t
        }),
          u.forEach((e, i) => {
            u[i] = e + t
          }))
      }
    }
    if (
      (Object.assign(e, { slides: d, snapGrid: c, slidesGrid: u, slidesSizesGrid: m }),
      i.centeredSlides && i.cssMode && !i.centeredSlidesBounds)
    ) {
      ;(f(s, '--swiper-centered-offset-before', -c[0] + 'px'),
        f(s, '--swiper-centered-offset-after', e.size / 2 - m[m.length - 1] / 2 + 'px'))
      const t = -e.snapGrid[0],
        i = -e.slidesGrid[0]
      ;((e.snapGrid = e.snapGrid.map((e) => e + t)), (e.slidesGrid = e.slidesGrid.map((e) => e + i)))
    }
    if (
      (p !== l && e.emit('slidesLengthChange'),
      c.length !== b && (e.params.watchOverflow && e.checkOverflow(), e.emit('snapGridLengthChange')),
      u.length !== y && e.emit('slidesGridLengthChange'),
      i.watchSlidesProgress && e.updateSlidesOffset(),
      e.emit('slidesUpdated'),
      !(o || i.cssMode || ('slide' !== i.effect && 'fade' !== i.effect)))
    ) {
      const t = `${i.containerModifierClass}backface-hidden`,
        s = e.el.classList.contains(t)
      p <= i.maxBackfaceHiddenSlides ? s || e.el.classList.add(t) : s && e.el.classList.remove(t)
    }
  },
  updateAutoHeight: function (e) {
    const t = this,
      i = [],
      s = t.virtual && t.params.virtual.enabled
    let r,
      n = 0
    'number' == typeof e ? t.setTransition(e) : !0 === e && t.setTransition(t.params.speed)
    const a = (e) => (s ? t.slides[t.getSlideIndexByData(e)] : t.slides[e])
    if ('auto' !== t.params.slidesPerView && t.params.slidesPerView > 1)
      if (t.params.centeredSlides)
        (t.visibleSlides || []).forEach((e) => {
          i.push(e)
        })
      else
        for (r = 0; r < Math.ceil(t.params.slidesPerView); r += 1) {
          const e = t.activeIndex + r
          if (e > t.slides.length && !s) break
          i.push(a(e))
        }
    else i.push(a(t.activeIndex))
    for (r = 0; r < i.length; r += 1)
      if (void 0 !== i[r]) {
        const e = i[r].offsetHeight
        n = e > n ? e : n
      }
    ;(n || 0 === n) && (t.wrapperEl.style.height = `${n}px`)
  },
  updateSlidesOffset: function () {
    const e = this,
      t = e.slides,
      i = e.isElement ? (e.isHorizontal() ? e.wrapperEl.offsetLeft : e.wrapperEl.offsetTop) : 0
    for (let s = 0; s < t.length; s += 1)
      t[s].swiperSlideOffset = (e.isHorizontal() ? t[s].offsetLeft : t[s].offsetTop) - i - e.cssOverflowAdjustment()
  },
  updateSlidesProgress: function (e = (this && this.translate) || 0) {
    const t = this,
      i = t.params,
      { slides: s, rtlTranslate: r, snapGrid: n } = t
    if (0 === s.length) return
    void 0 === s[0].swiperSlideOffset && t.updateSlidesOffset()
    let a = -e
    ;(r && (a = e), (t.visibleSlidesIndexes = []), (t.visibleSlides = []))
    let o = i.spaceBetween
    'string' == typeof o && o.indexOf('%') >= 0
      ? (o = (parseFloat(o.replace('%', '')) / 100) * t.size)
      : 'string' == typeof o && (o = parseFloat(o))
    for (let e = 0; e < s.length; e += 1) {
      const l = s[e]
      let d = l.swiperSlideOffset
      i.cssMode && i.centeredSlides && (d -= s[0].swiperSlideOffset)
      const p = (a + (i.centeredSlides ? t.minTranslate() : 0) - d) / (l.swiperSlideSize + o),
        c = (a - n[0] + (i.centeredSlides ? t.minTranslate() : 0) - d) / (l.swiperSlideSize + o),
        u = -(a - d),
        f = u + t.slidesSizesGrid[e],
        m = u >= 0 && u <= t.size - t.slidesSizesGrid[e],
        h = (u >= 0 && u < t.size - 1) || (f > 1 && f <= t.size) || (u <= 0 && f >= t.size)
      ;(h && (t.visibleSlides.push(l), t.visibleSlidesIndexes.push(e)),
        A(l, h, i.slideVisibleClass),
        A(l, m, i.slideFullyVisibleClass),
        (l.progress = r ? -p : p),
        (l.originalProgress = r ? -c : c))
    }
  },
  updateProgress: function (e) {
    const t = this
    if (void 0 === e) {
      const i = t.rtlTranslate ? -1 : 1
      e = (t && t.translate && t.translate * i) || 0
    }
    const i = t.params,
      s = t.maxTranslate() - t.minTranslate()
    let { progress: r, isBeginning: n, isEnd: a, progressLoop: o } = t
    const l = n,
      d = a
    if (0 === s) ((r = 0), (n = !0), (a = !0))
    else {
      r = (e - t.minTranslate()) / s
      const i = Math.abs(e - t.minTranslate()) < 1,
        o = Math.abs(e - t.maxTranslate()) < 1
      ;((n = i || r <= 0), (a = o || r >= 1), i && (r = 0), o && (r = 1))
    }
    if (i.loop) {
      const i = t.getSlideIndexByData(0),
        s = t.getSlideIndexByData(t.slides.length - 1),
        r = t.slidesGrid[i],
        n = t.slidesGrid[s],
        a = t.slidesGrid[t.slidesGrid.length - 1],
        l = Math.abs(e)
      ;((o = l >= r ? (l - r) / a : (l + a - n) / a), o > 1 && (o -= 1))
    }
    ;(Object.assign(t, { progress: r, progressLoop: o, isBeginning: n, isEnd: a }),
      (i.watchSlidesProgress || (i.centeredSlides && i.autoHeight)) && t.updateSlidesProgress(e),
      n && !l && t.emit('reachBeginning toEdge'),
      a && !d && t.emit('reachEnd toEdge'),
      ((l && !n) || (d && !a)) && t.emit('fromEdge'),
      t.emit('progress', r))
  },
  updateSlidesClasses: function () {
    const e = this,
      { slides: t, params: i, slidesEl: s, activeIndex: r } = e,
      n = e.virtual && i.virtual.enabled,
      a = e.grid && i.grid && i.grid.rows > 1,
      o = (e) => h(s, `.${i.slideClass}${e}, swiper-slide${e}`)[0]
    let l, d, p
    if (n)
      if (i.loop) {
        let t = r - e.virtual.slidesBefore
        ;(t < 0 && (t = e.virtual.slides.length + t),
          t >= e.virtual.slides.length && (t -= e.virtual.slides.length),
          (l = o(`[data-swiper-slide-index="${t}"]`)))
      } else l = o(`[data-swiper-slide-index="${r}"]`)
    else
      a
        ? ((l = t.find((e) => e.column === r)),
          (p = t.find((e) => e.column === r + 1)),
          (d = t.find((e) => e.column === r - 1)))
        : (l = t[r])
    ;(l &&
      (a ||
        ((p = (function (e, t) {
          const i = []
          for (; e.nextElementSibling; ) {
            const s = e.nextElementSibling
            ;(t ? s.matches(t) && i.push(s) : i.push(s), (e = s))
          }
          return i
        })(l, `.${i.slideClass}, swiper-slide`)[0]),
        i.loop && !p && (p = t[0]),
        (d = (function (e, t) {
          const i = []
          for (; e.previousElementSibling; ) {
            const s = e.previousElementSibling
            ;(t ? s.matches(t) && i.push(s) : i.push(s), (e = s))
          }
          return i
        })(l, `.${i.slideClass}, swiper-slide`)[0]),
        i.loop && 0 === !d && (d = t[t.length - 1]))),
      t.forEach((e) => {
        ;(O(e, e === l, i.slideActiveClass), O(e, e === p, i.slideNextClass), O(e, e === d, i.slidePrevClass))
      }),
      e.emitSlidesClasses())
  },
  updateActiveIndex: function (e) {
    const t = this,
      i = t.rtlTranslate ? t.translate : -t.translate,
      { snapGrid: s, params: r, activeIndex: n, realIndex: a, snapIndex: o } = t
    let l,
      d = e
    const p = (e) => {
      let i = e - t.virtual.slidesBefore
      return (
        i < 0 && (i = t.virtual.slides.length + i),
        i >= t.virtual.slides.length && (i -= t.virtual.slides.length),
        i
      )
    }
    if (
      (void 0 === d &&
        (d = (function (e) {
          const { slidesGrid: t, params: i } = e,
            s = e.rtlTranslate ? e.translate : -e.translate
          let r
          for (let e = 0; e < t.length; e += 1)
            void 0 !== t[e + 1]
              ? s >= t[e] && s < t[e + 1] - (t[e + 1] - t[e]) / 2
                ? (r = e)
                : s >= t[e] && s < t[e + 1] && (r = e + 1)
              : s >= t[e] && (r = e)
          return (i.normalizeSlideIndex && (r < 0 || void 0 === r) && (r = 0), r)
        })(t)),
      s.indexOf(i) >= 0)
    )
      l = s.indexOf(i)
    else {
      const e = Math.min(r.slidesPerGroupSkip, d)
      l = e + Math.floor((d - e) / r.slidesPerGroup)
    }
    if ((l >= s.length && (l = s.length - 1), d === n && !t.params.loop))
      return void (l !== o && ((t.snapIndex = l), t.emit('snapIndexChange')))
    if (d === n && t.params.loop && t.virtual && t.params.virtual.enabled) return void (t.realIndex = p(d))
    const c = t.grid && r.grid && r.grid.rows > 1
    let u
    if (t.virtual && r.virtual.enabled) u = r.loop ? p(d) : d
    else if (c) {
      const e = t.slides.find((e) => e.column === d)
      let i = parseInt(e.getAttribute('data-swiper-slide-index'), 10)
      ;(Number.isNaN(i) && (i = Math.max(t.slides.indexOf(e), 0)), (u = Math.floor(i / r.grid.rows)))
    } else if (t.slides[d]) {
      const e = t.slides[d].getAttribute('data-swiper-slide-index')
      u = e ? parseInt(e, 10) : d
    } else u = d
    ;(Object.assign(t, {
      previousSnapIndex: o,
      snapIndex: l,
      previousRealIndex: a,
      realIndex: u,
      previousIndex: n,
      activeIndex: d,
    }),
      t.initialized && G(t),
      t.emit('activeIndexChange'),
      t.emit('snapIndexChange'),
      (t.initialized || t.params.runCallbacksOnInit) && (a !== u && t.emit('realIndexChange'), t.emit('slideChange')))
  },
  updateClickedSlide: function (e, t) {
    const i = this,
      s = i.params
    let r = e.closest(`.${s.slideClass}, swiper-slide`)
    !r &&
      i.isElement &&
      t &&
      t.length > 1 &&
      t.includes(e) &&
      [...t.slice(t.indexOf(e) + 1, t.length)].forEach((e) => {
        !r && e.matches && e.matches(`.${s.slideClass}, swiper-slide`) && (r = e)
      })
    let n,
      a = !1
    if (r)
      for (let e = 0; e < i.slides.length; e += 1)
        if (i.slides[e] === r) {
          ;((a = !0), (n = e))
          break
        }
    if (!r || !a) return ((i.clickedSlide = void 0), void (i.clickedIndex = void 0))
    ;((i.clickedSlide = r),
      i.virtual && i.params.virtual.enabled
        ? (i.clickedIndex = parseInt(r.getAttribute('data-swiper-slide-index'), 10))
        : (i.clickedIndex = n),
      s.slideToClickedSlide && void 0 !== i.clickedIndex && i.clickedIndex !== i.activeIndex && i.slideToClickedSlide())
  },
}
var V = {
  getTranslate: function (e = this.isHorizontal() ? 'x' : 'y') {
    const { params: t, rtlTranslate: i, translate: s, wrapperEl: r } = this
    if (t.virtualTranslate) return i ? -s : s
    if (t.cssMode) return s
    let n = d(r, e)
    return ((n += this.cssOverflowAdjustment()), i && (n = -n), n || 0)
  },
  setTranslate: function (e, t) {
    const i = this,
      { rtlTranslate: s, params: r, wrapperEl: n, progress: a } = i
    let o,
      l = 0,
      d = 0
    ;(i.isHorizontal() ? (l = s ? -e : e) : (d = e),
      r.roundLengths && ((l = Math.floor(l)), (d = Math.floor(d))),
      (i.previousTranslate = i.translate),
      (i.translate = i.isHorizontal() ? l : d),
      r.cssMode
        ? (n[i.isHorizontal() ? 'scrollLeft' : 'scrollTop'] = i.isHorizontal() ? -l : -d)
        : r.virtualTranslate ||
          (i.isHorizontal() ? (l -= i.cssOverflowAdjustment()) : (d -= i.cssOverflowAdjustment()),
          (n.style.transform = `translate3d(${l}px, ${d}px, 0px)`)))
    const p = i.maxTranslate() - i.minTranslate()
    ;((o = 0 === p ? 0 : (e - i.minTranslate()) / p),
      o !== a && i.updateProgress(e),
      i.emit('setTranslate', i.translate, t))
  },
  minTranslate: function () {
    return -this.snapGrid[0]
  },
  maxTranslate: function () {
    return -this.snapGrid[this.snapGrid.length - 1]
  },
  translateTo: function (e = 0, t = this.params.speed, i = !0, s = !0, r) {
    const n = this,
      { params: a, wrapperEl: o } = n
    if (n.animating && a.preventInteractionOnTransition) return !1
    const l = n.minTranslate(),
      d = n.maxTranslate()
    let p
    if (((p = s && e > l ? l : s && e < d ? d : e), n.updateProgress(p), a.cssMode)) {
      const e = n.isHorizontal()
      if (0 === t) o[e ? 'scrollLeft' : 'scrollTop'] = -p
      else {
        if (!n.support.smoothScroll) return (m({ swiper: n, targetPosition: -p, side: e ? 'left' : 'top' }), !0)
        o.scrollTo({ [e ? 'left' : 'top']: -p, behavior: 'smooth' })
      }
      return !0
    }
    return (
      0 === t
        ? (n.setTransition(0), n.setTranslate(p), i && (n.emit('beforeTransitionStart', t, r), n.emit('transitionEnd')))
        : (n.setTransition(t),
          n.setTranslate(p),
          i && (n.emit('beforeTransitionStart', t, r), n.emit('transitionStart')),
          n.animating ||
            ((n.animating = !0),
            n.onTranslateToWrapperTransitionEnd ||
              (n.onTranslateToWrapperTransitionEnd = function (e) {
                n &&
                  !n.destroyed &&
                  e.target === this &&
                  (n.wrapperEl.removeEventListener('transitionend', n.onTranslateToWrapperTransitionEnd),
                  (n.onTranslateToWrapperTransitionEnd = null),
                  delete n.onTranslateToWrapperTransitionEnd,
                  (n.animating = !1),
                  i && n.emit('transitionEnd'))
              }),
            n.wrapperEl.addEventListener('transitionend', n.onTranslateToWrapperTransitionEnd))),
      !0
    )
  },
}
function N({ swiper: e, runCallbacks: t, direction: i, step: s }) {
  const { activeIndex: r, previousIndex: n } = e
  let a = i
  ;(a || (a = r > n ? 'next' : r < n ? 'prev' : 'reset'),
    e.emit(`transition${s}`),
    t && 'reset' === a
      ? e.emit(`slideResetTransition${s}`)
      : t &&
        r !== n &&
        (e.emit(`slideChangeTransition${s}`),
        'next' === a ? e.emit(`slideNextTransition${s}`) : e.emit(`slidePrevTransition${s}`)))
}
var B = {
  slideTo: function (e = 0, t, i = !0, s, r) {
    'string' == typeof e && (e = parseInt(e, 10))
    const n = this
    let a = e
    a < 0 && (a = 0)
    const {
      params: o,
      snapGrid: l,
      slidesGrid: d,
      previousIndex: p,
      activeIndex: c,
      rtlTranslate: u,
      wrapperEl: f,
      enabled: h,
    } = n
    if ((!h && !s && !r) || n.destroyed || (n.animating && o.preventInteractionOnTransition)) return !1
    void 0 === t && (t = n.params.speed)
    const g = Math.min(n.params.slidesPerGroupSkip, a)
    let v = g + Math.floor((a - g) / n.params.slidesPerGroup)
    v >= l.length && (v = l.length - 1)
    const w = -l[v]
    if (o.normalizeSlideIndex)
      for (let e = 0; e < d.length; e += 1) {
        const t = -Math.floor(100 * w),
          i = Math.floor(100 * d[e]),
          s = Math.floor(100 * d[e + 1])
        void 0 !== d[e + 1]
          ? t >= i && t < s - (s - i) / 2
            ? (a = e)
            : t >= i && t < s && (a = e + 1)
          : t >= i && (a = e)
      }
    if (n.initialized && a !== c) {
      if (!n.allowSlideNext && (u ? w > n.translate && w > n.minTranslate() : w < n.translate && w < n.minTranslate()))
        return !1
      if (!n.allowSlidePrev && w > n.translate && w > n.maxTranslate() && (c || 0) !== a) return !1
    }
    let b
    ;(a !== (p || 0) && i && n.emit('beforeSlideChangeStart'),
      n.updateProgress(w),
      (b = a > c ? 'next' : a < c ? 'prev' : 'reset'))
    const y = n.virtual && n.params.virtual.enabled
    if (!(y && r) && ((u && -w === n.translate) || (!u && w === n.translate)))
      return (
        n.updateActiveIndex(a),
        o.autoHeight && n.updateAutoHeight(),
        n.updateSlidesClasses(),
        'slide' !== o.effect && n.setTranslate(w),
        'reset' !== b && (n.transitionStart(i, b), n.transitionEnd(i, b)),
        !1
      )
    if (o.cssMode) {
      const e = n.isHorizontal(),
        i = u ? w : -w
      if (0 === t)
        (y && ((n.wrapperEl.style.scrollSnapType = 'none'), (n._immediateVirtual = !0)),
          y && !n._cssModeVirtualInitialSet && n.params.initialSlide > 0
            ? ((n._cssModeVirtualInitialSet = !0),
              requestAnimationFrame(() => {
                f[e ? 'scrollLeft' : 'scrollTop'] = i
              }))
            : (f[e ? 'scrollLeft' : 'scrollTop'] = i),
          y &&
            requestAnimationFrame(() => {
              ;((n.wrapperEl.style.scrollSnapType = ''), (n._immediateVirtual = !1))
            }))
      else {
        if (!n.support.smoothScroll) return (m({ swiper: n, targetPosition: i, side: e ? 'left' : 'top' }), !0)
        f.scrollTo({ [e ? 'left' : 'top']: i, behavior: 'smooth' })
      }
      return !0
    }
    const S = k().isSafari
    return (
      y && !r && S && n.isElement && n.virtual.update(!1, !1, a),
      n.setTransition(t),
      n.setTranslate(w),
      n.updateActiveIndex(a),
      n.updateSlidesClasses(),
      n.emit('beforeTransitionStart', t, s),
      n.transitionStart(i, b),
      0 === t
        ? n.transitionEnd(i, b)
        : n.animating ||
          ((n.animating = !0),
          n.onSlideToWrapperTransitionEnd ||
            (n.onSlideToWrapperTransitionEnd = function (e) {
              n &&
                !n.destroyed &&
                e.target === this &&
                (n.wrapperEl.removeEventListener('transitionend', n.onSlideToWrapperTransitionEnd),
                (n.onSlideToWrapperTransitionEnd = null),
                delete n.onSlideToWrapperTransitionEnd,
                n.transitionEnd(i, b))
            }),
          n.wrapperEl.addEventListener('transitionend', n.onSlideToWrapperTransitionEnd)),
      !0
    )
  },
  slideToLoop: function (e = 0, t, i = !0, s) {
    if ('string' == typeof e) {
      e = parseInt(e, 10)
    }
    const r = this
    if (r.destroyed) return
    void 0 === t && (t = r.params.speed)
    const n = r.grid && r.params.grid && r.params.grid.rows > 1
    let a = e
    if (r.params.loop)
      if (r.virtual && r.params.virtual.enabled) a += r.virtual.slidesBefore
      else {
        let e
        if (n) {
          const t = a * r.params.grid.rows
          e = r.slides.find((e) => 1 * e.getAttribute('data-swiper-slide-index') === t).column
        } else e = r.getSlideIndexByData(a)
        const t = n ? Math.ceil(r.slides.length / r.params.grid.rows) : r.slides.length,
          { centeredSlides: i, slidesOffsetBefore: o, slidesOffsetAfter: l } = r.params,
          d = i || !!o || !!l
        let p = r.params.slidesPerView
        'auto' === p
          ? (p = r.slidesPerViewDynamic())
          : ((p = Math.ceil(parseFloat(r.params.slidesPerView, 10))), d && p % 2 == 0 && (p += 1))
        let c = t - e < p
        if ((d && (c = c || e < Math.ceil(p / 2)), s && d && 'auto' !== r.params.slidesPerView && !n && (c = !1), c)) {
          const i = d
            ? e < r.activeIndex
              ? 'prev'
              : 'next'
            : e - r.activeIndex - 1 < r.params.slidesPerView
              ? 'next'
              : 'prev'
          r.loopFix({
            direction: i,
            slideTo: !0,
            activeSlideIndex: 'next' === i ? e + 1 : e - t + 1,
            slideRealIndex: 'next' === i ? r.realIndex : void 0,
          })
        }
        if (n) {
          const e = a * r.params.grid.rows
          a = r.slides.find((t) => 1 * t.getAttribute('data-swiper-slide-index') === e).column
        } else a = r.getSlideIndexByData(a)
      }
    return (
      requestAnimationFrame(() => {
        r.slideTo(a, t, i, s)
      }),
      r
    )
  },
  slideNext: function (e, t = !0, i) {
    const s = this,
      { enabled: r, params: n, animating: a } = s
    if (!r || s.destroyed) return s
    void 0 === e && (e = s.params.speed)
    let o = n.slidesPerGroup
    'auto' === n.slidesPerView &&
      1 === n.slidesPerGroup &&
      n.slidesPerGroupAuto &&
      (o = Math.max(s.slidesPerViewDynamic('current', !0), 1))
    const l = s.activeIndex < n.slidesPerGroupSkip ? 1 : o,
      d = s.virtual && n.virtual.enabled
    if (n.loop) {
      if (a && !d && n.loopPreventsSliding) return !1
      if (
        (s.loopFix({ direction: 'next' }),
        (s._clientLeft = s.wrapperEl.clientLeft),
        s.activeIndex === s.slides.length - 1 && n.cssMode)
      )
        return (
          requestAnimationFrame(() => {
            s.slideTo(s.activeIndex + l, e, t, i)
          }),
          !0
        )
    }
    return n.rewind && s.isEnd ? s.slideTo(0, e, t, i) : s.slideTo(s.activeIndex + l, e, t, i)
  },
  slidePrev: function (e, t = !0, i) {
    const s = this,
      { params: r, snapGrid: n, slidesGrid: a, rtlTranslate: o, enabled: l, animating: d } = s
    if (!l || s.destroyed) return s
    void 0 === e && (e = s.params.speed)
    const p = s.virtual && r.virtual.enabled
    if (r.loop) {
      if (d && !p && r.loopPreventsSliding) return !1
      ;(s.loopFix({ direction: 'prev' }), (s._clientLeft = s.wrapperEl.clientLeft))
    }
    function c(e) {
      return e < 0 ? -Math.floor(Math.abs(e)) : Math.floor(e)
    }
    const u = c(o ? s.translate : -s.translate),
      f = n.map((e) => c(e)),
      m = r.freeMode && r.freeMode.enabled
    let h = n[f.indexOf(u) - 1]
    if (void 0 === h && (r.cssMode || m)) {
      let e
      ;(n.forEach((t, i) => {
        u >= t && (e = i)
      }),
        void 0 !== e && (h = m ? n[e] : n[e > 0 ? e - 1 : e]))
    }
    let g = 0
    if (
      (void 0 !== h &&
        ((g = a.indexOf(h)),
        g < 0 && (g = s.activeIndex - 1),
        'auto' === r.slidesPerView &&
          1 === r.slidesPerGroup &&
          r.slidesPerGroupAuto &&
          ((g = g - s.slidesPerViewDynamic('previous', !0) + 1), (g = Math.max(g, 0)))),
      r.rewind && s.isBeginning)
    ) {
      const r =
        s.params.virtual && s.params.virtual.enabled && s.virtual ? s.virtual.slides.length - 1 : s.slides.length - 1
      return s.slideTo(r, e, t, i)
    }
    return r.loop && 0 === s.activeIndex && r.cssMode
      ? (requestAnimationFrame(() => {
          s.slideTo(g, e, t, i)
        }),
        !0)
      : s.slideTo(g, e, t, i)
  },
  slideReset: function (e, t = !0, i) {
    const s = this
    if (!s.destroyed) return (void 0 === e && (e = s.params.speed), s.slideTo(s.activeIndex, e, t, i))
  },
  slideToClosest: function (e, t = !0, i, s = 0.5) {
    const r = this
    if (r.destroyed) return
    void 0 === e && (e = r.params.speed)
    let n = r.activeIndex
    const a = Math.min(r.params.slidesPerGroupSkip, n),
      o = a + Math.floor((n - a) / r.params.slidesPerGroup),
      l = r.rtlTranslate ? r.translate : -r.translate
    if (l >= r.snapGrid[o]) {
      const e = r.snapGrid[o]
      l - e > (r.snapGrid[o + 1] - e) * s && (n += r.params.slidesPerGroup)
    } else {
      const e = r.snapGrid[o - 1]
      l - e <= (r.snapGrid[o] - e) * s && (n -= r.params.slidesPerGroup)
    }
    return ((n = Math.max(n, 0)), (n = Math.min(n, r.slidesGrid.length - 1)), r.slideTo(n, e, t, i))
  },
  slideToClickedSlide: function () {
    const e = this
    if (e.destroyed) return
    const { params: t, slidesEl: i } = e,
      s = 'auto' === t.slidesPerView ? e.slidesPerViewDynamic() : t.slidesPerView
    let r,
      n = e.getSlideIndexWhenGrid(e.clickedIndex)
    const a = e.isElement ? 'swiper-slide' : `.${t.slideClass}`,
      l = e.grid && e.params.grid && e.params.grid.rows > 1
    if (t.loop) {
      if (e.animating) return
      ;((r = parseInt(e.clickedSlide.getAttribute('data-swiper-slide-index'), 10)),
        t.centeredSlides
          ? e.slideToLoop(r)
          : n > (l ? (e.slides.length - s) / 2 - (e.params.grid.rows - 1) : e.slides.length - s)
            ? (e.loopFix(),
              (n = e.getSlideIndex(h(i, `${a}[data-swiper-slide-index="${r}"]`)[0])),
              o(() => {
                e.slideTo(n)
              }))
            : e.slideTo(n))
    } else e.slideTo(n)
  },
}
var F = {
  loopCreate: function (e, t) {
    const i = this,
      { params: s, slidesEl: r } = i
    if (!s.loop || (i.virtual && i.params.virtual.enabled)) return
    const n = () => {
        h(r, `.${s.slideClass}, swiper-slide`).forEach((e, t) => {
          e.setAttribute('data-swiper-slide-index', t)
        })
      },
      a = i.grid && s.grid && s.grid.rows > 1
    s.loopAddBlankSlides &&
      (s.slidesPerGroup > 1 || a) &&
      (() => {
        const e = h(r, `.${s.slideBlankClass}`)
        ;(e.forEach((e) => {
          e.remove()
        }),
          e.length > 0 && (i.recalcSlides(), i.updateSlides()))
      })()
    const o = s.slidesPerGroup * (a ? s.grid.rows : 1),
      l = i.slides.length % o !== 0,
      d = a && i.slides.length % s.grid.rows !== 0,
      p = (e) => {
        for (let t = 0; t < e; t += 1) {
          const e = i.isElement ? v('swiper-slide', [s.slideBlankClass]) : v('div', [s.slideClass, s.slideBlankClass])
          i.slidesEl.append(e)
        }
      }
    if (l) {
      if (s.loopAddBlankSlides) {
        ;(p(o - (i.slides.length % o)), i.recalcSlides(), i.updateSlides())
      } else g()
      n()
    } else if (d) {
      if (s.loopAddBlankSlides) {
        ;(p(s.grid.rows - (i.slides.length % s.grid.rows)), i.recalcSlides(), i.updateSlides())
      } else g()
      n()
    } else n()
    const c = s.centeredSlides || !!s.slidesOffsetBefore || !!s.slidesOffsetAfter
    i.loopFix({ slideRealIndex: e, direction: c ? void 0 : 'next', initial: t })
  },
  loopFix: function ({
    slideRealIndex: e,
    slideTo: t = !0,
    direction: i,
    setTranslate: s,
    activeSlideIndex: r,
    initial: n,
    byController: a,
    byMousewheel: o,
  } = {}) {
    const l = this
    if (!l.params.loop) return
    l.emit('beforeLoopFix')
    const { slides: d, allowSlidePrev: p, allowSlideNext: c, slidesEl: u, params: f } = l,
      { centeredSlides: m, slidesOffsetBefore: h, slidesOffsetAfter: v, initialSlide: w } = f,
      b = m || !!h || !!v
    if (((l.allowSlidePrev = !0), (l.allowSlideNext = !0), l.virtual && f.virtual.enabled))
      return (
        t &&
          (b || 0 !== l.snapIndex
            ? b && l.snapIndex < f.slidesPerView
              ? l.slideTo(l.virtual.slides.length + l.snapIndex, 0, !1, !0)
              : l.snapIndex === l.snapGrid.length - 1 && l.slideTo(l.virtual.slidesBefore, 0, !1, !0)
            : l.slideTo(l.virtual.slides.length, 0, !1, !0)),
        (l.allowSlidePrev = p),
        (l.allowSlideNext = c),
        void l.emit('loopFix')
      )
    let y = f.slidesPerView
    'auto' === y
      ? (y = l.slidesPerViewDynamic())
      : ((y = Math.ceil(parseFloat(f.slidesPerView, 10))), b && y % 2 == 0 && (y += 1))
    const S = f.slidesPerGroupAuto ? y : f.slidesPerGroup
    let T = b ? Math.max(S, Math.ceil(y / 2)) : S
    ;(T % S !== 0 && (T += S - (T % S)), (T += f.loopAdditionalSlides), (l.loopedSlides = T))
    const x = l.grid && f.grid && f.grid.rows > 1
    ;(d.length < y + T || ('cards' === l.params.effect && d.length < y + 2 * T) || (x && 'row' === f.grid.fill)) && g()
    const E = [],
      M = [],
      C = x ? Math.ceil(d.length / f.grid.rows) : d.length,
      P = n && C - w < y && !b
    let L = P ? w : l.activeIndex
    void 0 === r ? (r = l.getSlideIndex(d.find((e) => e.classList.contains(f.slideActiveClass)))) : (L = r)
    const k = 'next' === i || !i,
      I = 'prev' === i || !i
    let A = 0,
      O = 0
    const z = (x ? d[r].column : r) + (b && void 0 === s ? -y / 2 + 0.5 : 0)
    if (z < T) {
      A = Math.max(T - z, S)
      for (let e = 0; e < T - z; e += 1) {
        const t = e - Math.floor(e / C) * C
        if (x) {
          const e = C - t - 1
          for (let t = d.length - 1; t >= 0; t -= 1) d[t].column === e && E.push(t)
        } else E.push(C - t - 1)
      }
    } else if (z + y > C - T) {
      ;((O = Math.max(z - (C - 2 * T), S)), P && (O = Math.max(O, y - C + w + 1)))
      for (let e = 0; e < O; e += 1) {
        const t = e - Math.floor(e / C) * C
        x
          ? d.forEach((e, i) => {
              e.column === t && M.push(i)
            })
          : M.push(t)
      }
    }
    if (
      ((l.__preventObserver__ = !0),
      requestAnimationFrame(() => {
        l.__preventObserver__ = !1
      }),
      'cards' === l.params.effect &&
        d.length < y + 2 * T &&
        (M.includes(r) && M.splice(M.indexOf(r), 1), E.includes(r) && E.splice(E.indexOf(r), 1)),
      I &&
        E.forEach((e) => {
          ;((d[e].swiperLoopMoveDOM = !0), u.prepend(d[e]), (d[e].swiperLoopMoveDOM = !1))
        }),
      k &&
        M.forEach((e) => {
          ;((d[e].swiperLoopMoveDOM = !0), u.append(d[e]), (d[e].swiperLoopMoveDOM = !1))
        }),
      l.recalcSlides(),
      'auto' === f.slidesPerView
        ? l.updateSlides()
        : x &&
          ((E.length > 0 && I) || (M.length > 0 && k)) &&
          l.slides.forEach((e, t) => {
            l.grid.updateSlide(t, e, l.slides)
          }),
      f.watchSlidesProgress && l.updateSlidesOffset(),
      t)
    )
      if (E.length > 0 && I) {
        if (void 0 === e) {
          const e = l.slidesGrid[L],
            t = l.slidesGrid[L + A] - e
          o
            ? l.setTranslate(l.translate - t)
            : (l.slideTo(L + Math.ceil(A), 0, !1, !0),
              s &&
                ((l.touchEventsData.startTranslate = l.touchEventsData.startTranslate - t),
                (l.touchEventsData.currentTranslate = l.touchEventsData.currentTranslate - t)))
        } else if (s) {
          const e = x ? E.length / f.grid.rows : E.length
          ;(l.slideTo(l.activeIndex + e, 0, !1, !0), (l.touchEventsData.currentTranslate = l.translate))
        }
      } else if (M.length > 0 && k)
        if (void 0 === e) {
          const e = l.slidesGrid[L],
            t = l.slidesGrid[L - O] - e
          o
            ? l.setTranslate(l.translate - t)
            : (l.slideTo(L - O, 0, !1, !0),
              s &&
                ((l.touchEventsData.startTranslate = l.touchEventsData.startTranslate - t),
                (l.touchEventsData.currentTranslate = l.touchEventsData.currentTranslate - t)))
        } else {
          const e = x ? M.length / f.grid.rows : M.length
          l.slideTo(l.activeIndex - e, 0, !1, !0)
        }
    if (((l.allowSlidePrev = p), (l.allowSlideNext = c), l.controller && l.controller.control && !a)) {
      const n = { slideRealIndex: e, direction: i, setTranslate: s, activeSlideIndex: r, byController: !0 }
      Array.isArray(l.controller.control)
        ? l.controller.control.forEach((e) => {
            !e.destroyed &&
              e.params.loop &&
              e.loopFix({ ...n, slideTo: e.params.slidesPerView === f.slidesPerView && t })
          })
        : l.controller.control instanceof l.constructor &&
          l.controller.control.params.loop &&
          l.controller.control.loopFix({
            ...n,
            slideTo: l.controller.control.params.slidesPerView === f.slidesPerView && t,
          })
    }
    l.emit('loopFix')
  },
  loopDestroy: function () {
    const e = this,
      { params: t, slidesEl: i } = e
    if (!t.loop || !i || (e.virtual && e.params.virtual.enabled)) return
    e.recalcSlides()
    const s = []
    ;(e.slides.forEach((e) => {
      const t = void 0 === e.swiperSlideIndex ? 1 * e.getAttribute('data-swiper-slide-index') : e.swiperSlideIndex
      s[t] = e
    }),
      e.slides.forEach((e) => {
        e.removeAttribute('data-swiper-slide-index')
      }),
      s.forEach((e) => {
        i.append(e)
      }),
      e.recalcSlides(),
      e.slideTo(e.realIndex, 0))
  },
}
function R(e, t, i) {
  const s = a(),
    { params: r } = e,
    n = r.edgeSwipeDetection,
    o = r.edgeSwipeThreshold
  return !n || !(i <= o || i >= s.innerWidth - o) || ('prevent' === n && (t.preventDefault(), !0))
}
function H(e) {
  const t = this,
    i = r()
  let s = e
  s.originalEvent && (s = s.originalEvent)
  const n = t.touchEventsData
  if ('pointerdown' === s.type) {
    if (null !== n.pointerId && n.pointerId !== s.pointerId) return
    n.pointerId = s.pointerId
  } else 'touchstart' === s.type && 1 === s.targetTouches.length && (n.touchId = s.targetTouches[0].identifier)
  if ('touchstart' === s.type) return void R(t, s, s.targetTouches[0].pageX)
  const { params: o, touches: d, enabled: p } = t
  if (!p) return
  if (!o.simulateTouch && 'mouse' === s.pointerType) return
  if (t.animating && o.preventInteractionOnTransition) return
  !t.animating && o.cssMode && o.loop && t.loopFix()
  let c = s.target
  if (
    'wrapper' === o.touchEventsTarget &&
    !(function (e, t) {
      const i = a()
      let s = t.contains(e)
      !s &&
        i.HTMLSlotElement &&
        t instanceof HTMLSlotElement &&
        ((s = [...t.assignedElements()].includes(e)),
        s ||
          (s = (function (e, t) {
            const i = [t]
            for (; i.length > 0; ) {
              const t = i.shift()
              if (e === t) return !0
              i.push(
                ...t.children,
                ...(t.shadowRoot ? t.shadowRoot.children : []),
                ...(t.assignedElements ? t.assignedElements() : [])
              )
            }
          })(e, t)))
      return s
    })(c, t.wrapperEl)
  )
    return
  if ('which' in s && 3 === s.which) return
  if ('button' in s && s.button > 0) return
  if (n.isTouched && n.isMoved) return
  const u = !!o.noSwipingClass && '' !== o.noSwipingClass,
    f = s.composedPath ? s.composedPath() : s.path
  u && s.target && s.target.shadowRoot && f && (c = f[0])
  const m = o.noSwipingSelector ? o.noSwipingSelector : `.${o.noSwipingClass}`,
    h = !(!s.target || !s.target.shadowRoot)
  if (
    o.noSwiping &&
    (h
      ? (function (e, t = this) {
          return (function t(i) {
            if (!i || i === r() || i === a()) return null
            i.assignedSlot && (i = i.assignedSlot)
            const s = i.closest(e)
            return s || i.getRootNode ? s || t(i.getRootNode().host) : null
          })(t)
        })(m, c)
      : c.closest(m))
  )
    return void (t.allowClick = !0)
  if (o.swipeHandler && !c.closest(o.swipeHandler)) return
  ;((d.currentX = s.pageX), (d.currentY = s.pageY))
  const g = d.currentX,
    v = d.currentY
  if (!R(t, s, g)) return
  ;(Object.assign(n, { isTouched: !0, isMoved: !1, allowTouchCallbacks: !0, isScrolling: void 0, startMoving: void 0 }),
    (d.startX = g),
    (d.startY = v),
    (n.touchStartTime = l()),
    (t.allowClick = !0),
    t.updateSize(),
    (t.swipeDirection = void 0),
    o.threshold > 0 && (n.allowThresholdMove = !1))
  let w = !0
  ;(c.matches(n.focusableElements) && ((w = !1), 'SELECT' === c.nodeName && (n.isTouched = !1)),
    i.activeElement &&
      i.activeElement.matches(n.focusableElements) &&
      i.activeElement !== c &&
      ('mouse' === s.pointerType || ('mouse' !== s.pointerType && !c.matches(n.focusableElements))) &&
      i.activeElement.blur())
  const b = w && t.allowTouchMove && o.touchStartPreventDefault
  ;((!o.touchStartForcePreventDefault && !b) || c.isContentEditable || s.preventDefault(),
    o.freeMode && o.freeMode.enabled && t.freeMode && t.animating && !o.cssMode && t.freeMode.onTouchStart(),
    t.emit('touchStart', s))
}
function $(e) {
  const t = r(),
    i = this,
    s = i.touchEventsData,
    { params: n, touches: a, rtlTranslate: o, enabled: d } = i
  if (!d) return
  if (!n.simulateTouch && 'mouse' === e.pointerType) return
  let p,
    c = e
  if ((c.originalEvent && (c = c.originalEvent), 'pointermove' === c.type)) {
    if (null !== s.touchId) return
    if (c.pointerId !== s.pointerId) return
  }
  if ('touchmove' === c.type) {
    if (((p = [...c.changedTouches].find((e) => e.identifier === s.touchId)), !p || p.identifier !== s.touchId)) return
  } else p = c
  if (!s.isTouched) return void (s.startMoving && s.isScrolling && i.emit('touchMoveOpposite', c))
  const u = p.pageX,
    f = p.pageY
  if (c.preventedByNestedSwiper) return ((a.startX = u), void (a.startY = f))
  if (!i.allowTouchMove)
    return (
      c.target.matches(s.focusableElements) || (i.allowClick = !1),
      void (
        s.isTouched && (Object.assign(a, { startX: u, startY: f, currentX: u, currentY: f }), (s.touchStartTime = l()))
      )
    )
  if (n.touchReleaseOnEdges && !n.loop)
    if (i.isVertical()) {
      if ((f < a.startY && i.translate <= i.maxTranslate()) || (f > a.startY && i.translate >= i.minTranslate()))
        return ((s.isTouched = !1), void (s.isMoved = !1))
    } else {
      if (
        o &&
        ((u > a.startX && -i.translate <= i.maxTranslate()) || (u < a.startX && -i.translate >= i.minTranslate()))
      )
        return
      if (
        !o &&
        ((u < a.startX && i.translate <= i.maxTranslate()) || (u > a.startX && i.translate >= i.minTranslate()))
      )
        return
    }
  if (
    (t.activeElement &&
      t.activeElement.matches(s.focusableElements) &&
      t.activeElement !== c.target &&
      'mouse' !== c.pointerType &&
      t.activeElement.blur(),
    t.activeElement && c.target === t.activeElement && c.target.matches(s.focusableElements))
  )
    return ((s.isMoved = !0), void (i.allowClick = !1))
  ;(s.allowTouchCallbacks && i.emit('touchMove', c),
    (a.previousX = a.currentX),
    (a.previousY = a.currentY),
    (a.currentX = u),
    (a.currentY = f))
  const m = a.currentX - a.startX,
    h = a.currentY - a.startY
  if (i.params.threshold && Math.sqrt(m ** 2 + h ** 2) < i.params.threshold) return
  if (void 0 === s.isScrolling) {
    let e
    ;(i.isHorizontal() && a.currentY === a.startY) || (i.isVertical() && a.currentX === a.startX)
      ? (s.isScrolling = !1)
      : m * m + h * h >= 25 &&
        ((e = (180 * Math.atan2(Math.abs(h), Math.abs(m))) / Math.PI),
        (s.isScrolling = i.isHorizontal() ? e > n.touchAngle : 90 - e > n.touchAngle))
  }
  if (
    (s.isScrolling && i.emit('touchMoveOpposite', c),
    void 0 === s.startMoving && ((a.currentX === a.startX && a.currentY === a.startY) || (s.startMoving = !0)),
    s.isScrolling || ('touchmove' === c.type && s.preventTouchMoveFromPointerMove))
  )
    return void (s.isTouched = !1)
  if (!s.startMoving) return
  ;((i.allowClick = !1),
    !n.cssMode && c.cancelable && c.preventDefault(),
    n.touchMoveStopPropagation && !n.nested && c.stopPropagation())
  let g = i.isHorizontal() ? m : h,
    v = i.isHorizontal() ? a.currentX - a.previousX : a.currentY - a.previousY
  ;(n.oneWayMovement && ((g = Math.abs(g) * (o ? 1 : -1)), (v = Math.abs(v) * (o ? 1 : -1))),
    (a.diff = g),
    (g *= n.touchRatio),
    o && ((g = -g), (v = -v)))
  const w = i.touchesDirection
  ;((i.swipeDirection = g > 0 ? 'prev' : 'next'), (i.touchesDirection = v > 0 ? 'prev' : 'next'))
  const b = i.params.loop && !n.cssMode,
    y = ('next' === i.touchesDirection && i.allowSlideNext) || ('prev' === i.touchesDirection && i.allowSlidePrev)
  if (!s.isMoved) {
    if (
      (b && y && i.loopFix({ direction: i.swipeDirection }),
      (s.startTranslate = i.getTranslate()),
      i.setTransition(0),
      i.animating)
    ) {
      const e = new window.CustomEvent('transitionend', {
        bubbles: !0,
        cancelable: !0,
        detail: { bySwiperTouchMove: !0 },
      })
      i.wrapperEl.dispatchEvent(e)
    }
    ;((s.allowMomentumBounce = !1),
      !n.grabCursor || (!0 !== i.allowSlideNext && !0 !== i.allowSlidePrev) || i.setGrabCursor(!0),
      i.emit('sliderFirstMove', c))
  }
  if (
    (new Date().getTime(),
    !1 !== n._loopSwapReset &&
      s.isMoved &&
      s.allowThresholdMove &&
      w !== i.touchesDirection &&
      b &&
      y &&
      Math.abs(g) >= 1)
  )
    return (
      Object.assign(a, { startX: u, startY: f, currentX: u, currentY: f, startTranslate: s.currentTranslate }),
      (s.loopSwapReset = !0),
      void (s.startTranslate = s.currentTranslate)
    )
  ;(i.emit('sliderMove', c), (s.isMoved = !0), (s.currentTranslate = g + s.startTranslate))
  let S = !0,
    T = n.resistanceRatio
  if (
    (n.touchReleaseOnEdges && (T = 0),
    g > 0
      ? (b &&
          y &&
          s.allowThresholdMove &&
          s.currentTranslate >
            (n.centeredSlides
              ? i.minTranslate() -
                i.slidesSizesGrid[i.activeIndex + 1] -
                ('auto' !== n.slidesPerView && i.slides.length - n.slidesPerView >= 2
                  ? i.slidesSizesGrid[i.activeIndex + 1] + i.params.spaceBetween
                  : 0) -
                i.params.spaceBetween
              : i.minTranslate()) &&
          i.loopFix({ direction: 'prev', setTranslate: !0, activeSlideIndex: 0 }),
        s.currentTranslate > i.minTranslate() &&
          ((S = !1),
          n.resistance &&
            (s.currentTranslate = i.minTranslate() - 1 + (-i.minTranslate() + s.startTranslate + g) ** T)))
      : g < 0 &&
        (b &&
          y &&
          s.allowThresholdMove &&
          s.currentTranslate <
            (n.centeredSlides
              ? i.maxTranslate() +
                i.slidesSizesGrid[i.slidesSizesGrid.length - 1] +
                i.params.spaceBetween +
                ('auto' !== n.slidesPerView && i.slides.length - n.slidesPerView >= 2
                  ? i.slidesSizesGrid[i.slidesSizesGrid.length - 1] + i.params.spaceBetween
                  : 0)
              : i.maxTranslate()) &&
          i.loopFix({
            direction: 'next',
            setTranslate: !0,
            activeSlideIndex:
              i.slides.length -
              ('auto' === n.slidesPerView ? i.slidesPerViewDynamic() : Math.ceil(parseFloat(n.slidesPerView, 10))),
          }),
        s.currentTranslate < i.maxTranslate() &&
          ((S = !1),
          n.resistance &&
            (s.currentTranslate = i.maxTranslate() + 1 - (i.maxTranslate() - s.startTranslate - g) ** T))),
    S && (c.preventedByNestedSwiper = !0),
    !i.allowSlideNext &&
      'next' === i.swipeDirection &&
      s.currentTranslate < s.startTranslate &&
      (s.currentTranslate = s.startTranslate),
    !i.allowSlidePrev &&
      'prev' === i.swipeDirection &&
      s.currentTranslate > s.startTranslate &&
      (s.currentTranslate = s.startTranslate),
    i.allowSlidePrev || i.allowSlideNext || (s.currentTranslate = s.startTranslate),
    n.threshold > 0)
  ) {
    if (!(Math.abs(g) > n.threshold || s.allowThresholdMove)) return void (s.currentTranslate = s.startTranslate)
    if (!s.allowThresholdMove)
      return (
        (s.allowThresholdMove = !0),
        (a.startX = a.currentX),
        (a.startY = a.currentY),
        (s.currentTranslate = s.startTranslate),
        void (a.diff = i.isHorizontal() ? a.currentX - a.startX : a.currentY - a.startY)
      )
  }
  n.followFinger &&
    !n.cssMode &&
    (((n.freeMode && n.freeMode.enabled && i.freeMode) || n.watchSlidesProgress) &&
      (i.updateActiveIndex(), i.updateSlidesClasses()),
    n.freeMode && n.freeMode.enabled && i.freeMode && i.freeMode.onTouchMove(),
    i.updateProgress(s.currentTranslate),
    i.setTranslate(s.currentTranslate))
}
function j(e) {
  const t = this,
    i = t.touchEventsData
  let s,
    r = e
  r.originalEvent && (r = r.originalEvent)
  if ('touchend' === r.type || 'touchcancel' === r.type) {
    if (((s = [...r.changedTouches].find((e) => e.identifier === i.touchId)), !s || s.identifier !== i.touchId)) return
  } else {
    if (null !== i.touchId) return
    if (r.pointerId !== i.pointerId) return
    s = r
  }
  if (['pointercancel', 'pointerout', 'pointerleave', 'contextmenu'].includes(r.type)) {
    if (!(['pointercancel', 'contextmenu'].includes(r.type) && (t.browser.isSafari || t.browser.isWebView))) return
  }
  ;((i.pointerId = null), (i.touchId = null))
  const { params: n, touches: a, rtlTranslate: d, slidesGrid: p, enabled: c } = t
  if (!c) return
  if (!n.simulateTouch && 'mouse' === r.pointerType) return
  if ((i.allowTouchCallbacks && t.emit('touchEnd', r), (i.allowTouchCallbacks = !1), !i.isTouched))
    return (i.isMoved && n.grabCursor && t.setGrabCursor(!1), (i.isMoved = !1), void (i.startMoving = !1))
  n.grabCursor &&
    i.isMoved &&
    i.isTouched &&
    (!0 === t.allowSlideNext || !0 === t.allowSlidePrev) &&
    t.setGrabCursor(!1)
  const u = l(),
    f = u - i.touchStartTime
  if (t.allowClick) {
    const e = r.path || (r.composedPath && r.composedPath())
    ;(t.updateClickedSlide((e && e[0]) || r.target, e),
      t.emit('tap click', r),
      f < 300 && u - i.lastClickTime < 300 && t.emit('doubleTap doubleClick', r))
  }
  if (
    ((i.lastClickTime = l()),
    o(() => {
      t.destroyed || (t.allowClick = !0)
    }),
    !i.isTouched ||
      !i.isMoved ||
      !t.swipeDirection ||
      (0 === a.diff && !i.loopSwapReset) ||
      (i.currentTranslate === i.startTranslate && !i.loopSwapReset))
  )
    return ((i.isTouched = !1), (i.isMoved = !1), void (i.startMoving = !1))
  let m
  if (
    ((i.isTouched = !1),
    (i.isMoved = !1),
    (i.startMoving = !1),
    (m = n.followFinger ? (d ? t.translate : -t.translate) : -i.currentTranslate),
    n.cssMode)
  )
    return
  if (n.freeMode && n.freeMode.enabled) return void t.freeMode.onTouchEnd({ currentPos: m })
  const h = m >= -t.maxTranslate() && !t.params.loop
  let g = 0,
    v = t.slidesSizesGrid[0]
  for (let e = 0; e < p.length; e += e < n.slidesPerGroupSkip ? 1 : n.slidesPerGroup) {
    const t = e < n.slidesPerGroupSkip - 1 ? 1 : n.slidesPerGroup
    void 0 !== p[e + t]
      ? (h || (m >= p[e] && m < p[e + t])) && ((g = e), (v = p[e + t] - p[e]))
      : (h || m >= p[e]) && ((g = e), (v = p[p.length - 1] - p[p.length - 2]))
  }
  let w = null,
    b = null
  n.rewind &&
    (t.isBeginning
      ? (b = n.virtual && n.virtual.enabled && t.virtual ? t.virtual.slides.length - 1 : t.slides.length - 1)
      : t.isEnd && (w = 0))
  const y = (m - p[g]) / v,
    S = g < n.slidesPerGroupSkip - 1 ? 1 : n.slidesPerGroup
  if (f > n.longSwipesMs) {
    if (!n.longSwipes) return void t.slideTo(t.activeIndex)
    ;('next' === t.swipeDirection &&
      (y >= n.longSwipesRatio ? t.slideTo(n.rewind && t.isEnd ? w : g + S) : t.slideTo(g)),
      'prev' === t.swipeDirection &&
        (y > 1 - n.longSwipesRatio
          ? t.slideTo(g + S)
          : null !== b && y < 0 && Math.abs(y) > n.longSwipesRatio
            ? t.slideTo(b)
            : t.slideTo(g)))
  } else {
    if (!n.shortSwipes) return void t.slideTo(t.activeIndex)
    t.navigation && (r.target === t.navigation.nextEl || r.target === t.navigation.prevEl)
      ? r.target === t.navigation.nextEl
        ? t.slideTo(g + S)
        : t.slideTo(g)
      : ('next' === t.swipeDirection && t.slideTo(null !== w ? w : g + S),
        'prev' === t.swipeDirection && t.slideTo(null !== b ? b : g))
  }
}
function q() {
  const e = this,
    { params: t, el: i } = e
  if (i && 0 === i.offsetWidth) return
  t.breakpoints && e.setBreakpoint()
  const { allowSlideNext: s, allowSlidePrev: r, snapGrid: n } = e,
    a = e.virtual && e.params.virtual.enabled
  ;((e.allowSlideNext = !0), (e.allowSlidePrev = !0), e.updateSize(), e.updateSlides(), e.updateSlidesClasses())
  const o = a && t.loop
  ;(!('auto' === t.slidesPerView || t.slidesPerView > 1) || !e.isEnd || e.isBeginning || e.params.centeredSlides || o
    ? e.params.loop && !a
      ? e.slideToLoop(e.realIndex, 0, !1, !0)
      : e.slideTo(e.activeIndex, 0, !1, !0)
    : e.slideTo(e.slides.length - 1, 0, !1, !0),
    e.autoplay &&
      e.autoplay.running &&
      e.autoplay.paused &&
      (clearTimeout(e.autoplay.resizeTimeout),
      (e.autoplay.resizeTimeout = setTimeout(() => {
        e.autoplay && e.autoplay.running && e.autoplay.paused && e.autoplay.resume()
      }, 500))),
    (e.allowSlidePrev = r),
    (e.allowSlideNext = s),
    e.params.watchOverflow && n !== e.snapGrid && e.checkOverflow())
}
function W(e) {
  const t = this
  t.enabled &&
    (t.allowClick ||
      (t.params.preventClicks && e.preventDefault(),
      t.params.preventClicksPropagation && t.animating && (e.stopPropagation(), e.stopImmediatePropagation())))
}
function X() {
  const e = this,
    { wrapperEl: t, rtlTranslate: i, enabled: s } = e
  if (!s) return
  let r
  ;((e.previousTranslate = e.translate),
    e.isHorizontal() ? (e.translate = -t.scrollLeft) : (e.translate = -t.scrollTop),
    0 === e.translate && (e.translate = 0),
    e.updateActiveIndex(),
    e.updateSlidesClasses())
  const n = e.maxTranslate() - e.minTranslate()
  ;((r = 0 === n ? 0 : (e.translate - e.minTranslate()) / n),
    r !== e.progress && e.updateProgress(i ? -e.translate : e.translate),
    e.emit('setTranslate', e.translate, !1))
}
function Y(e) {
  const t = this
  ;(z(t, e.target), t.params.cssMode || ('auto' !== t.params.slidesPerView && !t.params.autoHeight) || t.update())
}
function U() {
  const e = this
  e.documentTouchHandlerProceeded ||
    ((e.documentTouchHandlerProceeded = !0), e.params.touchReleaseOnEdges && (e.el.style.touchAction = 'auto'))
}
const K = (e, t) => {
  const i = r(),
    { params: s, el: n, wrapperEl: a, device: o } = e,
    l = !!s.nested,
    d = 'on' === t ? 'addEventListener' : 'removeEventListener',
    p = t
  n &&
    'string' != typeof n &&
    (i[d]('touchstart', e.onDocumentTouchStart, { passive: !1, capture: l }),
    n[d]('touchstart', e.onTouchStart, { passive: !1 }),
    n[d]('pointerdown', e.onTouchStart, { passive: !1 }),
    i[d]('touchmove', e.onTouchMove, { passive: !1, capture: l }),
    i[d]('pointermove', e.onTouchMove, { passive: !1, capture: l }),
    i[d]('touchend', e.onTouchEnd, { passive: !0 }),
    i[d]('pointerup', e.onTouchEnd, { passive: !0 }),
    i[d]('pointercancel', e.onTouchEnd, { passive: !0 }),
    i[d]('touchcancel', e.onTouchEnd, { passive: !0 }),
    i[d]('pointerout', e.onTouchEnd, { passive: !0 }),
    i[d]('pointerleave', e.onTouchEnd, { passive: !0 }),
    i[d]('contextmenu', e.onTouchEnd, { passive: !0 }),
    (s.preventClicks || s.preventClicksPropagation) && n[d]('click', e.onClick, !0),
    s.cssMode && a[d]('scroll', e.onScroll),
    s.updateOnWindowResize
      ? e[p](o.ios || o.android ? 'resize orientationchange observerUpdate' : 'resize observerUpdate', q, !0)
      : e[p]('observerUpdate', q, !0),
    n[d]('load', e.onLoad, { capture: !0 }))
}
const Z = (e, t) => e.grid && t.grid && t.grid.rows > 1
var J = {
  init: !0,
  direction: 'horizontal',
  oneWayMovement: !1,
  swiperElementNodeName: 'SWIPER-CONTAINER',
  touchEventsTarget: 'wrapper',
  initialSlide: 0,
  speed: 300,
  cssMode: !1,
  updateOnWindowResize: !0,
  resizeObserver: !0,
  nested: !1,
  createElements: !1,
  eventsPrefix: 'swiper',
  enabled: !0,
  focusableElements: 'input, select, option, textarea, button, video, label',
  width: null,
  height: null,
  preventInteractionOnTransition: !1,
  userAgent: null,
  url: null,
  edgeSwipeDetection: !1,
  edgeSwipeThreshold: 20,
  autoHeight: !1,
  setWrapperSize: !1,
  virtualTranslate: !1,
  effect: 'slide',
  breakpoints: void 0,
  breakpointsBase: 'window',
  spaceBetween: 0,
  slidesPerView: 1,
  slidesPerGroup: 1,
  slidesPerGroupSkip: 0,
  slidesPerGroupAuto: !1,
  centeredSlides: !1,
  centeredSlidesBounds: !1,
  slidesOffsetBefore: 0,
  slidesOffsetAfter: 0,
  normalizeSlideIndex: !0,
  centerInsufficientSlides: !1,
  snapToSlideEdge: !1,
  watchOverflow: !0,
  roundLengths: !1,
  touchRatio: 1,
  touchAngle: 45,
  simulateTouch: !0,
  shortSwipes: !0,
  longSwipes: !0,
  longSwipesRatio: 0.5,
  longSwipesMs: 300,
  followFinger: !0,
  allowTouchMove: !0,
  threshold: 5,
  touchMoveStopPropagation: !1,
  touchStartPreventDefault: !0,
  touchStartForcePreventDefault: !1,
  touchReleaseOnEdges: !1,
  uniqueNavElements: !0,
  resistance: !0,
  resistanceRatio: 0.85,
  watchSlidesProgress: !1,
  grabCursor: !1,
  preventClicks: !0,
  preventClicksPropagation: !0,
  slideToClickedSlide: !1,
  loop: !1,
  loopAddBlankSlides: !0,
  loopAdditionalSlides: 0,
  loopPreventsSliding: !0,
  rewind: !1,
  allowSlidePrev: !0,
  allowSlideNext: !0,
  swipeHandler: null,
  noSwiping: !0,
  noSwipingClass: 'swiper-no-swiping',
  noSwipingSelector: null,
  passiveListeners: !0,
  maxBackfaceHiddenSlides: 10,
  containerModifierClass: 'swiper-',
  slideClass: 'swiper-slide',
  slideBlankClass: 'swiper-slide-blank',
  slideActiveClass: 'swiper-slide-active',
  slideVisibleClass: 'swiper-slide-visible',
  slideFullyVisibleClass: 'swiper-slide-fully-visible',
  slideNextClass: 'swiper-slide-next',
  slidePrevClass: 'swiper-slide-prev',
  wrapperClass: 'swiper-wrapper',
  lazyPreloaderClass: 'swiper-lazy-preloader',
  lazyPreloadPrevNext: 0,
  runCallbacksOnInit: !0,
  _emitClasses: !1,
}
function Q(e, t) {
  return function (i = {}) {
    const s = Object.keys(i)[0],
      r = i[s]
    'object' == typeof r && null !== r
      ? (!0 === e[s] && (e[s] = { enabled: !0 }),
        'navigation' === s && e[s] && e[s].enabled && !e[s].prevEl && !e[s].nextEl && (e[s].auto = !0),
        ['pagination', 'scrollbar'].indexOf(s) >= 0 && e[s] && e[s].enabled && !e[s].el && (e[s].auto = !0),
        s in e && 'enabled' in r
          ? ('object' != typeof e[s] || 'enabled' in e[s] || (e[s].enabled = !0),
            e[s] || (e[s] = { enabled: !1 }),
            u(t, i))
          : u(t, i))
      : u(t, i)
  }
}
const ee = {
    eventsEmitter: I,
    update: _,
    translate: V,
    transition: {
      setTransition: function (e, t) {
        const i = this
        ;(i.params.cssMode ||
          ((i.wrapperEl.style.transitionDuration = `${e}ms`),
          (i.wrapperEl.style.transitionDelay = 0 === e ? '0ms' : '')),
          i.emit('setTransition', e, t))
      },
      transitionStart: function (e = !0, t) {
        const i = this,
          { params: s } = i
        s.cssMode ||
          (s.autoHeight && i.updateAutoHeight(), N({ swiper: i, runCallbacks: e, direction: t, step: 'Start' }))
      },
      transitionEnd: function (e = !0, t) {
        const i = this,
          { params: s } = i
        ;((i.animating = !1),
          s.cssMode || (i.setTransition(0), N({ swiper: i, runCallbacks: e, direction: t, step: 'End' })))
      },
    },
    slide: B,
    loop: F,
    grabCursor: {
      setGrabCursor: function (e) {
        const t = this
        if (!t.params.simulateTouch || (t.params.watchOverflow && t.isLocked) || t.params.cssMode) return
        const i = 'container' === t.params.touchEventsTarget ? t.el : t.wrapperEl
        ;(t.isElement && (t.__preventObserver__ = !0),
          (i.style.cursor = 'move'),
          (i.style.cursor = e ? 'grabbing' : 'grab'),
          t.isElement &&
            requestAnimationFrame(() => {
              t.__preventObserver__ = !1
            }))
      },
      unsetGrabCursor: function () {
        const e = this
        ;(e.params.watchOverflow && e.isLocked) ||
          e.params.cssMode ||
          (e.isElement && (e.__preventObserver__ = !0),
          (e['container' === e.params.touchEventsTarget ? 'el' : 'wrapperEl'].style.cursor = ''),
          e.isElement &&
            requestAnimationFrame(() => {
              e.__preventObserver__ = !1
            }))
      },
    },
    events: {
      attachEvents: function () {
        const e = this,
          { params: t } = e
        ;((e.onTouchStart = H.bind(e)),
          (e.onTouchMove = $.bind(e)),
          (e.onTouchEnd = j.bind(e)),
          (e.onDocumentTouchStart = U.bind(e)),
          t.cssMode && (e.onScroll = X.bind(e)),
          (e.onClick = W.bind(e)),
          (e.onLoad = Y.bind(e)),
          K(e, 'on'))
      },
      detachEvents: function () {
        K(this, 'off')
      },
    },
    breakpoints: {
      setBreakpoint: function () {
        const e = this,
          { realIndex: t, initialized: i, params: s, el: n } = e,
          a = s.breakpoints
        if (!a || (a && 0 === Object.keys(a).length)) return
        const o = r(),
          l = 'window' !== s.breakpointsBase && s.breakpointsBase ? 'container' : s.breakpointsBase,
          d =
            ['window', 'container'].includes(s.breakpointsBase) || !s.breakpointsBase
              ? e.el
              : o.querySelector(s.breakpointsBase),
          p = e.getBreakpoint(a, l, d)
        if (!p || e.currentBreakpoint === p) return
        const c = (p in a ? a[p] : void 0) || e.originalParams,
          f = Z(e, s),
          m = Z(e, c),
          h = e.params.grabCursor,
          g = c.grabCursor,
          v = s.enabled
        ;(f && !m
          ? (n.classList.remove(`${s.containerModifierClass}grid`, `${s.containerModifierClass}grid-column`),
            e.emitContainerClasses())
          : !f &&
            m &&
            (n.classList.add(`${s.containerModifierClass}grid`),
            ((c.grid.fill && 'column' === c.grid.fill) || (!c.grid.fill && 'column' === s.grid.fill)) &&
              n.classList.add(`${s.containerModifierClass}grid-column`),
            e.emitContainerClasses()),
          h && !g ? e.unsetGrabCursor() : !h && g && e.setGrabCursor(),
          ['navigation', 'pagination', 'scrollbar'].forEach((t) => {
            if (void 0 === c[t]) return
            const i = s[t] && s[t].enabled,
              r = c[t] && c[t].enabled
            ;(i && !r && e[t].disable(), !i && r && e[t].enable())
          }))
        const w = c.direction && c.direction !== s.direction,
          b = s.loop && (c.slidesPerView !== s.slidesPerView || w),
          y = s.loop
        ;(w && i && e.changeDirection(), u(e.params, c))
        const S = e.params.enabled,
          T = e.params.loop
        ;(Object.assign(e, {
          allowTouchMove: e.params.allowTouchMove,
          allowSlideNext: e.params.allowSlideNext,
          allowSlidePrev: e.params.allowSlidePrev,
        }),
          v && !S ? e.disable() : !v && S && e.enable(),
          (e.currentBreakpoint = p),
          e.emit('_beforeBreakpoint', c),
          i &&
            (b
              ? (e.loopDestroy(), e.loopCreate(t), e.updateSlides())
              : !y && T
                ? (e.loopCreate(t), e.updateSlides())
                : y && !T && e.loopDestroy()),
          e.emit('breakpoint', c))
      },
      getBreakpoint: function (e, t = 'window', i) {
        if (!e || ('container' === t && !i)) return
        let s = !1
        const r = a(),
          n = 'window' === t ? r.innerHeight : i.clientHeight,
          o = Object.keys(e).map((e) => {
            if ('string' == typeof e && 0 === e.indexOf('@')) {
              const t = parseFloat(e.substr(1))
              return { value: n * t, point: e }
            }
            return { value: e, point: e }
          })
        o.sort((e, t) => parseInt(e.value, 10) - parseInt(t.value, 10))
        for (let e = 0; e < o.length; e += 1) {
          const { point: n, value: a } = o[e]
          'window' === t ? r.matchMedia(`(min-width: ${a}px)`).matches && (s = n) : a <= i.clientWidth && (s = n)
        }
        return s || 'max'
      },
    },
    checkOverflow: {
      checkOverflow: function () {
        const e = this,
          { isLocked: t, params: i } = e,
          { slidesOffsetBefore: s } = i
        if (s) {
          const t = e.slides.length - 1,
            i = e.slidesGrid[t] + e.slidesSizesGrid[t] + 2 * s
          e.isLocked = e.size > i
        } else e.isLocked = 1 === e.snapGrid.length
        ;(!0 === i.allowSlideNext && (e.allowSlideNext = !e.isLocked),
          !0 === i.allowSlidePrev && (e.allowSlidePrev = !e.isLocked),
          t && t !== e.isLocked && (e.isEnd = !1),
          t !== e.isLocked && e.emit(e.isLocked ? 'lock' : 'unlock'))
      },
    },
    classes: {
      addClasses: function () {
        const e = this,
          { classNames: t, params: i, rtl: s, el: r, device: n } = e,
          a = (function (e, t) {
            const i = []
            return (
              e.forEach((e) => {
                'object' == typeof e
                  ? Object.keys(e).forEach((s) => {
                      e[s] && i.push(t + s)
                    })
                  : 'string' == typeof e && i.push(t + e)
              }),
              i
            )
          })(
            [
              'initialized',
              i.direction,
              { 'free-mode': e.params.freeMode && i.freeMode.enabled },
              { autoheight: i.autoHeight },
              { rtl: s },
              { grid: i.grid && i.grid.rows > 1 },
              { 'grid-column': i.grid && i.grid.rows > 1 && 'column' === i.grid.fill },
              { android: n.android },
              { ios: n.ios },
              { 'css-mode': i.cssMode },
              { centered: i.cssMode && i.centeredSlides },
              { 'watch-progress': i.watchSlidesProgress },
            ],
            i.containerModifierClass
          )
        ;(t.push(...a), r.classList.add(...t), e.emitContainerClasses())
      },
      removeClasses: function () {
        const { el: e, classNames: t } = this
        e && 'string' != typeof e && (e.classList.remove(...t), this.emitContainerClasses())
      },
    },
  },
  te = {}
class ie {
  constructor(...e) {
    let t, i
    ;(1 === e.length && e[0].constructor && 'Object' === Object.prototype.toString.call(e[0]).slice(8, -1)
      ? (i = e[0])
      : ([t, i] = e),
      i || (i = {}),
      (i = u({}, i)),
      t && !i.el && (i.el = t))
    const s = r()
    if (i.el && 'string' == typeof i.el && s.querySelectorAll(i.el).length > 1) {
      const e = []
      return (
        s.querySelectorAll(i.el).forEach((t) => {
          const s = u({}, i, { el: t })
          e.push(new ie(s))
        }),
        e
      )
    }
    const n = this
    ;((n.__swiper__ = !0),
      (n.support = P()),
      (n.device = L({ userAgent: i.userAgent })),
      (n.browser = k()),
      (n.eventsListeners = {}),
      (n.eventsAnyListeners = []),
      (n.modules = [...n.__modules__]),
      i.modules &&
        Array.isArray(i.modules) &&
        i.modules.forEach((e) => {
          'function' == typeof e && n.modules.indexOf(e) < 0 && n.modules.push(e)
        }))
    const a = {}
    n.modules.forEach((e) => {
      e({
        params: i,
        swiper: n,
        extendParams: Q(i, a),
        on: n.on.bind(n),
        once: n.once.bind(n),
        off: n.off.bind(n),
        emit: n.emit.bind(n),
      })
    })
    const o = u({}, J, a)
    return (
      (n.params = u({}, o, te, i)),
      (n.originalParams = u({}, n.params)),
      (n.passedParams = u({}, i)),
      n.params &&
        n.params.on &&
        Object.keys(n.params.on).forEach((e) => {
          n.on(e, n.params.on[e])
        }),
      n.params && n.params.onAny && n.onAny(n.params.onAny),
      Object.assign(n, {
        enabled: n.params.enabled,
        el: t,
        classNames: [],
        slides: [],
        slidesGrid: [],
        snapGrid: [],
        slidesSizesGrid: [],
        isHorizontal: () => 'horizontal' === n.params.direction,
        isVertical: () => 'vertical' === n.params.direction,
        activeIndex: 0,
        realIndex: 0,
        isBeginning: !0,
        isEnd: !1,
        translate: 0,
        previousTranslate: 0,
        progress: 0,
        velocity: 0,
        animating: !1,
        cssOverflowAdjustment() {
          return Math.trunc(this.translate / 2 ** 23) * 2 ** 23
        },
        allowSlideNext: n.params.allowSlideNext,
        allowSlidePrev: n.params.allowSlidePrev,
        touchEventsData: {
          isTouched: void 0,
          isMoved: void 0,
          allowTouchCallbacks: void 0,
          touchStartTime: void 0,
          isScrolling: void 0,
          currentTranslate: void 0,
          startTranslate: void 0,
          allowThresholdMove: void 0,
          focusableElements: n.params.focusableElements,
          lastClickTime: 0,
          clickTimeout: void 0,
          velocities: [],
          allowMomentumBounce: void 0,
          startMoving: void 0,
          pointerId: null,
          touchId: null,
        },
        allowClick: !0,
        allowTouchMove: n.params.allowTouchMove,
        touches: { startX: 0, startY: 0, currentX: 0, currentY: 0, diff: 0 },
        imagesToLoad: [],
        imagesLoaded: 0,
      }),
      n.emit('_swiper'),
      n.params.init && n.init(),
      n
    )
  }
  getDirectionLabel(e) {
    return this.isHorizontal()
      ? e
      : {
          width: 'height',
          'margin-top': 'margin-left',
          'margin-bottom ': 'margin-right',
          'margin-left': 'margin-top',
          'margin-right': 'margin-bottom',
          'padding-left': 'padding-top',
          'padding-right': 'padding-bottom',
          marginRight: 'marginBottom',
        }[e]
  }
  getSlideIndex(e) {
    const { slidesEl: t, params: i } = this,
      s = b(h(t, `.${i.slideClass}, swiper-slide`)[0])
    return b(e) - s
  }
  getSlideIndexByData(e) {
    return this.getSlideIndex(this.slides.find((t) => 1 * t.getAttribute('data-swiper-slide-index') === e))
  }
  getSlideIndexWhenGrid(e) {
    return (
      this.grid &&
        this.params.grid &&
        this.params.grid.rows > 1 &&
        ('column' === this.params.grid.fill
          ? (e = Math.floor(e / this.params.grid.rows))
          : 'row' === this.params.grid.fill && (e %= Math.ceil(this.slides.length / this.params.grid.rows))),
      e
    )
  }
  recalcSlides() {
    const { slidesEl: e, params: t } = this
    this.slides = h(e, `.${t.slideClass}, swiper-slide`)
  }
  enable() {
    const e = this
    e.enabled || ((e.enabled = !0), e.params.grabCursor && e.setGrabCursor(), e.emit('enable'))
  }
  disable() {
    const e = this
    e.enabled && ((e.enabled = !1), e.params.grabCursor && e.unsetGrabCursor(), e.emit('disable'))
  }
  setProgress(e, t) {
    const i = this
    e = Math.min(Math.max(e, 0), 1)
    const s = i.minTranslate(),
      r = (i.maxTranslate() - s) * e + s
    ;(i.translateTo(r, void 0 === t ? 0 : t), i.updateActiveIndex(), i.updateSlidesClasses())
  }
  emitContainerClasses() {
    const e = this
    if (!e.params._emitClasses || !e.el) return
    const t = e.el.className
      .split(' ')
      .filter((t) => 0 === t.indexOf('swiper') || 0 === t.indexOf(e.params.containerModifierClass))
    e.emit('_containerClasses', t.join(' '))
  }
  getSlideClasses(e) {
    const t = this
    return t.destroyed
      ? ''
      : e.className
          .split(' ')
          .filter((e) => 0 === e.indexOf('swiper-slide') || 0 === e.indexOf(t.params.slideClass))
          .join(' ')
  }
  emitSlidesClasses() {
    const e = this
    if (!e.params._emitClasses || !e.el) return
    const t = []
    ;(e.slides.forEach((i) => {
      const s = e.getSlideClasses(i)
      ;(t.push({ slideEl: i, classNames: s }), e.emit('_slideClass', i, s))
    }),
      e.emit('_slideClasses', t))
  }
  slidesPerViewDynamic(e = 'current', t = !1) {
    const { params: i, slides: s, slidesGrid: r, slidesSizesGrid: n, size: a, activeIndex: o } = this
    let l = 1
    if ('number' == typeof i.slidesPerView) return i.slidesPerView
    if (i.centeredSlides) {
      let e,
        t = s[o] ? Math.ceil(s[o].swiperSlideSize) : 0
      for (let i = o + 1; i < s.length; i += 1)
        s[i] && !e && ((t += Math.ceil(s[i].swiperSlideSize)), (l += 1), t > a && (e = !0))
      for (let i = o - 1; i >= 0; i -= 1) s[i] && !e && ((t += s[i].swiperSlideSize), (l += 1), t > a && (e = !0))
    } else if ('current' === e)
      for (let e = o + 1; e < s.length; e += 1) {
        ;(t ? r[e] + n[e] - r[o] < a : r[e] - r[o] < a) && (l += 1)
      }
    else
      for (let e = o - 1; e >= 0; e -= 1) {
        r[o] - r[e] < a && (l += 1)
      }
    return l
  }
  update() {
    const e = this
    if (!e || e.destroyed) return
    const { snapGrid: t, params: i } = e
    function s() {
      const t = e.rtlTranslate ? -1 * e.translate : e.translate,
        i = Math.min(Math.max(t, e.maxTranslate()), e.minTranslate())
      ;(e.setTranslate(i), e.updateActiveIndex(), e.updateSlidesClasses())
    }
    let r
    if (
      (i.breakpoints && e.setBreakpoint(),
      [...e.el.querySelectorAll('[loading="lazy"]')].forEach((t) => {
        t.complete && z(e, t)
      }),
      e.updateSize(),
      e.updateSlides(),
      e.updateProgress(),
      e.updateSlidesClasses(),
      i.freeMode && i.freeMode.enabled && !i.cssMode)
    )
      (s(), i.autoHeight && e.updateAutoHeight())
    else {
      if (('auto' === i.slidesPerView || i.slidesPerView > 1) && e.isEnd && !i.centeredSlides) {
        const t = e.virtual && i.virtual.enabled ? e.virtual.slides : e.slides
        r = e.slideTo(t.length - 1, 0, !1, !0)
      } else r = e.slideTo(e.activeIndex, 0, !1, !0)
      r || s()
    }
    ;(i.watchOverflow && t !== e.snapGrid && e.checkOverflow(), e.emit('update'))
  }
  changeDirection(e, t = !0) {
    const i = this,
      s = i.params.direction
    return (
      e || (e = 'horizontal' === s ? 'vertical' : 'horizontal'),
      e === s ||
        ('horizontal' !== e && 'vertical' !== e) ||
        (i.el.classList.remove(`${i.params.containerModifierClass}${s}`),
        i.el.classList.add(`${i.params.containerModifierClass}${e}`),
        i.emitContainerClasses(),
        (i.params.direction = e),
        i.slides.forEach((t) => {
          'vertical' === e ? (t.style.width = '') : (t.style.height = '')
        }),
        i.emit('changeDirection'),
        t && i.update()),
      i
    )
  }
  changeLanguageDirection(e) {
    const t = this
    ;(t.rtl && 'rtl' === e) ||
      (!t.rtl && 'ltr' === e) ||
      ((t.rtl = 'rtl' === e),
      (t.rtlTranslate = 'horizontal' === t.params.direction && t.rtl),
      t.rtl
        ? (t.el.classList.add(`${t.params.containerModifierClass}rtl`), (t.el.dir = 'rtl'))
        : (t.el.classList.remove(`${t.params.containerModifierClass}rtl`), (t.el.dir = 'ltr')),
      t.update())
  }
  mount(e) {
    const t = this
    if (t.mounted) return !0
    let i = e || t.params.el
    if (('string' == typeof i && (i = document.querySelector(i)), !i)) return !1
    ;((i.swiper = t),
      i.parentNode &&
        i.parentNode.host &&
        i.parentNode.host.nodeName === t.params.swiperElementNodeName.toUpperCase() &&
        (t.isElement = !0))
    const s = () => `.${(t.params.wrapperClass || '').trim().split(' ').join('.')}`
    let r = (() => {
      if (i && i.shadowRoot && i.shadowRoot.querySelector) {
        return i.shadowRoot.querySelector(s())
      }
      return h(i, s())[0]
    })()
    return (
      !r &&
        t.params.createElements &&
        ((r = v('div', t.params.wrapperClass)),
        i.append(r),
        h(i, `.${t.params.slideClass}`).forEach((e) => {
          r.append(e)
        })),
      Object.assign(t, {
        el: i,
        wrapperEl: r,
        slidesEl: t.isElement && !i.parentNode.host.slideSlots ? i.parentNode.host : r,
        hostEl: t.isElement ? i.parentNode.host : i,
        mounted: !0,
        rtl: 'rtl' === i.dir.toLowerCase() || 'rtl' === w(i, 'direction'),
        rtlTranslate:
          'horizontal' === t.params.direction && ('rtl' === i.dir.toLowerCase() || 'rtl' === w(i, 'direction')),
        wrongRTL: '-webkit-box' === w(r, 'display'),
      }),
      !0
    )
  }
  init(e) {
    const t = this
    if (t.initialized) return t
    if (!1 === t.mount(e)) return t
    ;(t.emit('beforeInit'),
      t.params.breakpoints && t.setBreakpoint(),
      t.addClasses(),
      t.updateSize(),
      t.updateSlides(),
      t.params.watchOverflow && t.checkOverflow(),
      t.params.grabCursor && t.enabled && t.setGrabCursor(),
      t.params.loop && t.virtual && t.params.virtual.enabled
        ? t.slideTo(t.params.initialSlide + t.virtual.slidesBefore, 0, t.params.runCallbacksOnInit, !1, !0)
        : t.slideTo(t.params.initialSlide, 0, t.params.runCallbacksOnInit, !1, !0),
      t.params.loop && t.loopCreate(void 0, !0),
      t.attachEvents())
    const i = [...t.el.querySelectorAll('[loading="lazy"]')]
    return (
      t.isElement && i.push(...t.hostEl.querySelectorAll('[loading="lazy"]')),
      i.forEach((e) => {
        e.complete
          ? z(t, e)
          : e.addEventListener('load', (e) => {
              z(t, e.target)
            })
      }),
      G(t),
      (t.initialized = !0),
      G(t),
      t.emit('init'),
      t.emit('afterInit'),
      t
    )
  }
  destroy(e = !0, t = !0) {
    const i = this,
      { params: s, el: r, wrapperEl: n, slides: a } = i
    return (
      void 0 === i.params ||
        i.destroyed ||
        (i.emit('beforeDestroy'),
        (i.initialized = !1),
        i.detachEvents(),
        s.loop && i.loopDestroy(),
        t &&
          (i.removeClasses(),
          r && 'string' != typeof r && r.removeAttribute('style'),
          n && n.removeAttribute('style'),
          a &&
            a.length &&
            a.forEach((e) => {
              ;(e.classList.remove(
                s.slideVisibleClass,
                s.slideFullyVisibleClass,
                s.slideActiveClass,
                s.slideNextClass,
                s.slidePrevClass
              ),
                e.removeAttribute('style'),
                e.removeAttribute('data-swiper-slide-index'))
            })),
        i.emit('destroy'),
        Object.keys(i.eventsListeners).forEach((e) => {
          i.off(e)
        }),
        !1 !== e &&
          (i.el && 'string' != typeof i.el && (i.el.swiper = null),
          (function (e) {
            const t = e
            Object.keys(t).forEach((e) => {
              try {
                t[e] = null
              } catch (e) {}
              try {
                delete t[e]
              } catch (e) {}
            })
          })(i)),
        (i.destroyed = !0)),
      null
    )
  }
  static extendDefaults(e) {
    u(te, e)
  }
  static get extendedDefaults() {
    return te
  }
  static get defaults() {
    return J
  }
  static installModule(e) {
    ie.prototype.__modules__ || (ie.prototype.__modules__ = [])
    const t = ie.prototype.__modules__
    'function' == typeof e && t.indexOf(e) < 0 && t.push(e)
  }
  static use(e) {
    return Array.isArray(e) ? (e.forEach((e) => ie.installModule(e)), ie) : (ie.installModule(e), ie)
  }
}
function se({ swiper: e, extendParams: t, on: i, emit: s }) {
  const n = r(),
    o = a()
  function l(t) {
    if (!e.enabled) return
    const { rtlTranslate: i } = e
    let l = t
    l.originalEvent && (l = l.originalEvent)
    const d = l.keyCode || l.charCode,
      p = e.params.keyboard.pageUpDown,
      c = p && 33 === d,
      u = p && 34 === d,
      f = 37 === d,
      m = 39 === d,
      h = 38 === d,
      g = 40 === d
    if (!e.allowSlideNext && ((e.isHorizontal() && m) || (e.isVertical() && g) || u)) return !1
    if (!e.allowSlidePrev && ((e.isHorizontal() && f) || (e.isVertical() && h) || c)) return !1
    if (l.shiftKey || l.altKey || l.ctrlKey || l.metaKey) return
    if (
      n.activeElement &&
      (n.activeElement.isContentEditable ||
        (n.activeElement.nodeName &&
          ('input' === n.activeElement.nodeName.toLowerCase() ||
            'textarea' === n.activeElement.nodeName.toLowerCase())))
    )
      return
    if (e.params.keyboard.onlyInViewport && (c || u || f || m || h || g)) {
      let t = !1
      if (
        y(e.el, `.${e.params.slideClass}, swiper-slide`).length > 0 &&
        0 === y(e.el, `.${e.params.slideActiveClass}`).length
      )
        return
      const s = e.el,
        n = s.clientWidth,
        l = s.clientHeight,
        d = o.innerWidth,
        p = o.innerHeight,
        c = (function (e) {
          const t = a(),
            i = r(),
            s = e.getBoundingClientRect(),
            n = i.body,
            o = e.clientTop || n.clientTop || 0,
            l = e.clientLeft || n.clientLeft || 0,
            d = e === t ? t.scrollY : e.scrollTop,
            p = e === t ? t.scrollX : e.scrollLeft
          return { top: s.top + d - o, left: s.left + p - l }
        })(s)
      i && (c.left -= s.scrollLeft)
      const u = [
        [c.left, c.top],
        [c.left + n, c.top],
        [c.left, c.top + l],
        [c.left + n, c.top + l],
      ]
      for (let e = 0; e < u.length; e += 1) {
        const i = u[e]
        if (i[0] >= 0 && i[0] <= d && i[1] >= 0 && i[1] <= p) {
          if (0 === i[0] && 0 === i[1]) continue
          t = !0
        }
      }
      if (!t) return
    }
    const v = e.params.keyboard.speed
    ;(e.isHorizontal()
      ? ((c || u || f || m) && (l.preventDefault ? l.preventDefault() : (l.returnValue = !1)),
        (((u || m) && !i) || ((c || f) && i)) && e.slideNext(v),
        (((c || f) && !i) || ((u || m) && i)) && e.slidePrev(v))
      : ((c || u || h || g) && (l.preventDefault ? l.preventDefault() : (l.returnValue = !1)),
        (u || g) && e.slideNext(v),
        (c || h) && e.slidePrev(v)),
      s('keyPress', d))
  }
  function d() {
    e.keyboard.enabled || (n.addEventListener('keydown', l), (e.keyboard.enabled = !0))
  }
  function p() {
    e.keyboard.enabled && (n.removeEventListener('keydown', l), (e.keyboard.enabled = !1))
  }
  ;((e.keyboard = { enabled: !1 }),
    t({ keyboard: { enabled: !1, onlyInViewport: !0, pageUpDown: !0, speed: void 0 } }),
    i('init', () => {
      e.params.keyboard.enabled && d()
    }),
    i('destroy', () => {
      e.keyboard.enabled && p()
    }),
    Object.assign(e.keyboard, { enable: d, disable: p }))
}
;(Object.keys(ee).forEach((e) => {
  Object.keys(ee[e]).forEach((t) => {
    ie.prototype[t] = ee[e][t]
  })
}),
  ie.use([
    function ({ swiper: e, on: t, emit: i }) {
      const s = a()
      let r = null,
        n = null
      const o = () => {
          e && !e.destroyed && e.initialized && (i('beforeResize'), i('resize'))
        },
        l = () => {
          e && !e.destroyed && e.initialized && i('orientationchange')
        }
      ;(t('init', () => {
        e.params.resizeObserver && void 0 !== s.ResizeObserver
          ? e &&
            !e.destroyed &&
            e.initialized &&
            ((r = new ResizeObserver((t) => {
              n = s.requestAnimationFrame(() => {
                const { width: i, height: s } = e
                let r = i,
                  n = s
                ;(t.forEach(({ contentBoxSize: t, contentRect: i, target: s }) => {
                  ;(s && s !== e.el) ||
                    ((r = i ? i.width : (t[0] || t).inlineSize), (n = i ? i.height : (t[0] || t).blockSize))
                }),
                  (r === i && n === s) || o())
              })
            })),
            r.observe(e.el))
          : (s.addEventListener('resize', o), s.addEventListener('orientationchange', l))
      }),
        t('destroy', () => {
          ;(n && s.cancelAnimationFrame(n),
            r && r.unobserve && e.el && (r.unobserve(e.el), (r = null)),
            s.removeEventListener('resize', o),
            s.removeEventListener('orientationchange', l))
        }))
    },
    function ({ swiper: e, extendParams: t, on: i, emit: s }) {
      const r = [],
        n = a(),
        o = (t, i = {}) => {
          const a = new (n.MutationObserver || n.WebkitMutationObserver)((t) => {
            if (e.__preventObserver__) return
            if (1 === t.length) return void s('observerUpdate', t[0])
            const i = function () {
              s('observerUpdate', t[0])
            }
            n.requestAnimationFrame ? n.requestAnimationFrame(i) : n.setTimeout(i, 0)
          })
          ;(a.observe(t, {
            attributes: void 0 === i.attributes || i.attributes,
            childList: e.isElement || (void 0 === i.childList || i).childList,
            characterData: void 0 === i.characterData || i.characterData,
          }),
            r.push(a))
        }
      ;(t({ observer: !1, observeParents: !1, observeSlideChildren: !1 }),
        i('init', () => {
          if (e.params.observer) {
            if (e.params.observeParents) {
              const t = y(e.hostEl)
              for (let e = 0; e < t.length; e += 1) o(t[e])
            }
            ;(o(e.hostEl, { childList: e.params.observeSlideChildren }), o(e.wrapperEl, { attributes: !1 }))
          }
        }),
        i('destroy', () => {
          ;(r.forEach((e) => {
            e.disconnect()
          }),
            r.splice(0, r.length))
        }))
    },
  ]))
const re =
  '<svg class="swiper-navigation-icon" width="11" height="20" viewBox="0 0 11 20" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M0.38296 20.0762C0.111788 19.805 0.111788 19.3654 0.38296 19.0942L9.19758 10.2796L0.38296 1.46497C0.111788 1.19379 0.111788 0.754138 0.38296 0.482966C0.654131 0.211794 1.09379 0.211794 1.36496 0.482966L10.4341 9.55214C10.8359 9.9539 10.8359 10.6053 10.4341 11.007L1.36496 20.0762C1.09379 20.3474 0.654131 20.3474 0.38296 20.0762Z" fill="currentColor"/></svg>'
function ne({ swiper: e, extendParams: t, on: i, emit: s }) {
  function r(t) {
    let i
    return t && 'string' == typeof t && e.isElement && ((i = e.el.querySelector(t) || e.hostEl.querySelector(t)), i)
      ? i
      : (t &&
          ('string' == typeof t && (i = [...document.querySelectorAll(t)]),
          e.params.uniqueNavElements &&
          'string' == typeof t &&
          i &&
          i.length > 1 &&
          1 === e.el.querySelectorAll(t).length
            ? (i = e.el.querySelector(t))
            : i && 1 === i.length && (i = i[0])),
        t && !i ? t : i)
  }
  function n(t, i) {
    const s = e.params.navigation
    ;(t = T(t)).forEach((t) => {
      t &&
        (t.classList[i ? 'add' : 'remove'](...s.disabledClass.split(' ')),
        'BUTTON' === t.tagName && (t.disabled = i),
        e.params.watchOverflow && e.enabled && t.classList[e.isLocked ? 'add' : 'remove'](s.lockClass))
    })
  }
  function a() {
    const { nextEl: t, prevEl: i } = e.navigation
    if (e.params.loop) return (n(i, !1), void n(t, !1))
    ;(n(i, e.isBeginning && !e.params.rewind), n(t, e.isEnd && !e.params.rewind))
  }
  function o(t) {
    ;(t.preventDefault(), (!e.isBeginning || e.params.loop || e.params.rewind) && (e.slidePrev(), s('navigationPrev')))
  }
  function l(t) {
    ;(t.preventDefault(), (!e.isEnd || e.params.loop || e.params.rewind) && (e.slideNext(), s('navigationNext')))
  }
  function d() {
    const t = e.params.navigation
    if (
      ((e.params.navigation = (function (e, t, i, s) {
        return (
          e.params.createElements &&
            Object.keys(s).forEach((r) => {
              if (!i[r] && !0 === i.auto) {
                let n = h(e.el, `.${s[r]}`)[0]
                ;(n || ((n = v('div', s[r])), (n.className = s[r]), e.el.append(n)), (i[r] = n), (t[r] = n))
              }
            }),
          i
        )
      })(e, e.originalParams.navigation, e.params.navigation, {
        nextEl: 'swiper-button-next',
        prevEl: 'swiper-button-prev',
      })),
      !t.nextEl && !t.prevEl)
    )
      return
    let i = r(t.nextEl),
      s = r(t.prevEl)
    ;(Object.assign(e.navigation, { nextEl: i, prevEl: s }), (i = T(i)), (s = T(s)))
    const n = (i, s) => {
      if (i) {
        if (t.addIcons && i.matches('.swiper-button-next,.swiper-button-prev') && !i.querySelector('svg')) {
          const e = document.createElement('div')
          ;(x(e, re), i.appendChild(e.querySelector('svg')), e.remove())
        }
        i.addEventListener('click', 'next' === s ? l : o)
      }
      !e.enabled && i && i.classList.add(...t.lockClass.split(' '))
    }
    ;(i.forEach((e) => n(e, 'next')), s.forEach((e) => n(e, 'prev')))
  }
  function p() {
    let { nextEl: t, prevEl: i } = e.navigation
    ;((t = T(t)), (i = T(i)))
    const s = (t, i) => {
      ;(t.removeEventListener('click', 'next' === i ? l : o),
        t.classList.remove(...e.params.navigation.disabledClass.split(' ')))
    }
    ;(t.forEach((e) => s(e, 'next')), i.forEach((e) => s(e, 'prev')))
  }
  ;(t({
    navigation: {
      nextEl: null,
      prevEl: null,
      addIcons: !0,
      hideOnClick: !1,
      disabledClass: 'swiper-button-disabled',
      hiddenClass: 'swiper-button-hidden',
      lockClass: 'swiper-button-lock',
      navigationDisabledClass: 'swiper-navigation-disabled',
    },
  }),
    (e.navigation = { nextEl: null, prevEl: null, arrowSvg: re }),
    i('init', () => {
      !1 === e.params.navigation.enabled ? c() : (d(), a())
    }),
    i('toEdge fromEdge lock unlock', () => {
      a()
    }),
    i('destroy', () => {
      p()
    }),
    i('enable disable', () => {
      let { nextEl: t, prevEl: i } = e.navigation
      ;((t = T(t)),
        (i = T(i)),
        e.enabled
          ? a()
          : [...t, ...i].filter((e) => !!e).forEach((t) => t.classList.add(e.params.navigation.lockClass)))
    }),
    i('click', (t, i) => {
      let { nextEl: r, prevEl: n } = e.navigation
      ;((r = T(r)), (n = T(n)))
      const a = i.target
      let o = n.includes(a) || r.includes(a)
      if (e.isElement && !o) {
        const e = i.path || (i.composedPath && i.composedPath())
        e && (o = e.find((e) => r.includes(e) || n.includes(e)))
      }
      if (e.params.navigation.hideOnClick && !o) {
        if (
          e.pagination &&
          e.params.pagination &&
          e.params.pagination.clickable &&
          (e.pagination.el === a || e.pagination.el.contains(a))
        )
          return
        let t
        ;(r.length
          ? (t = r[0].classList.contains(e.params.navigation.hiddenClass))
          : n.length && (t = n[0].classList.contains(e.params.navigation.hiddenClass)),
          s(!0 === t ? 'navigationShow' : 'navigationHide'),
          [...r, ...n].filter((e) => !!e).forEach((t) => t.classList.toggle(e.params.navigation.hiddenClass)))
      }
    }))
  const c = () => {
    ;(e.el.classList.add(...e.params.navigation.navigationDisabledClass.split(' ')), p())
  }
  Object.assign(e.navigation, {
    enable: () => {
      ;(e.el.classList.remove(...e.params.navigation.navigationDisabledClass.split(' ')), d(), a())
    },
    disable: c,
    update: a,
    init: d,
    destroy: p,
  })
}
function ae(e = '') {
  return `.${e
    .trim()
    .replace(/([\.:!+\/()[\]#>~*^$|=,'"@{}\\])/g, '\\$1')
    .replace(/ /g, '.')}`
}
function oe({ swiper: e, extendParams: t, on: i }) {
  ;(t({
    a11y: {
      enabled: !0,
      notificationClass: 'swiper-notification',
      prevSlideMessage: 'Previous slide',
      nextSlideMessage: 'Next slide',
      firstSlideMessage: 'This is the first slide',
      lastSlideMessage: 'This is the last slide',
      paginationBulletMessage: 'Go to slide {{index}}',
      slideLabelMessage: '{{index}} / {{slidesLength}}',
      containerMessage: null,
      containerRoleDescriptionMessage: null,
      containerRole: null,
      itemRoleDescriptionMessage: null,
      slideRole: 'group',
      id: null,
      scrollOnFocus: !0,
      wrapperLiveRegion: !0,
    },
  }),
    (e.a11y = { clicked: !1 }))
  let s,
    n,
    a = null,
    o = new Date().getTime()
  function l(e) {
    const t = a
    0 !== t.length && x(t, e)
  }
  function d(e) {
    ;(e = T(e)).forEach((e) => {
      e.setAttribute('tabIndex', '0')
    })
  }
  function p(e) {
    ;(e = T(e)).forEach((e) => {
      e.setAttribute('tabIndex', '-1')
    })
  }
  function c(e, t) {
    ;(e = T(e)).forEach((e) => {
      e.setAttribute('role', t)
    })
  }
  function u(e, t) {
    ;(e = T(e)).forEach((e) => {
      e.setAttribute('aria-roledescription', t)
    })
  }
  function f(e, t) {
    ;(e = T(e)).forEach((e) => {
      e.setAttribute('aria-label', t)
    })
  }
  function m(e) {
    ;(e = T(e)).forEach((e) => {
      e.setAttribute('aria-disabled', !0)
    })
  }
  function h(e) {
    ;(e = T(e)).forEach((e) => {
      e.setAttribute('aria-disabled', !1)
    })
  }
  function g(t) {
    if (13 !== t.keyCode && 32 !== t.keyCode) return
    const i = e.params.a11y,
      s = t.target
    if (
      !e.pagination ||
      !e.pagination.el ||
      (s !== e.pagination.el && !e.pagination.el.contains(t.target)) ||
      t.target.matches(ae(e.params.pagination.bulletClass))
    ) {
      if (e.navigation && e.navigation.prevEl && e.navigation.nextEl) {
        const t = T(e.navigation.prevEl)
        ;(T(e.navigation.nextEl).includes(s) &&
          ((e.isEnd && !e.params.loop) || e.slideNext(), e.isEnd ? l(i.lastSlideMessage) : l(i.nextSlideMessage)),
          t.includes(s) &&
            ((e.isBeginning && !e.params.loop) || e.slidePrev(),
            e.isBeginning ? l(i.firstSlideMessage) : l(i.prevSlideMessage)))
      }
      e.pagination && s.matches(ae(e.params.pagination.bulletClass)) && s.click()
    }
  }
  function w() {
    return e.pagination && e.pagination.bullets && e.pagination.bullets.length
  }
  function y() {
    return w() && e.params.pagination.clickable
  }
  const S = (e, t, i) => {
      ;(d(e),
        'BUTTON' !== e.tagName && (c(e, 'button'), e.addEventListener('keydown', g)),
        f(e, i),
        (function (e, t) {
          ;(e = T(e)).forEach((e) => {
            e.setAttribute('aria-controls', t)
          })
        })(e, t))
    },
    E = (t) => {
      ;(n && n !== t.target && !n.contains(t.target) && (s = !0), (e.a11y.clicked = !0))
    },
    M = () => {
      ;((s = !1),
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            e.destroyed || (e.a11y.clicked = !1)
          })
        }))
    },
    C = (e) => {
      o = new Date().getTime()
    },
    P = (t) => {
      if (e.a11y.clicked || !e.params.a11y.scrollOnFocus) return
      if (new Date().getTime() - o < 100) return
      const i = t.target.closest(`.${e.params.slideClass}, swiper-slide`)
      if (!i || !e.slides.includes(i)) return
      n = i
      const r = e.virtual && e.params.virtual.enabled,
        a = (r ? parseInt(i.getAttribute('data-swiper-slide-index'), 10) : e.slides.indexOf(i)) === e.activeIndex,
        l = e.params.watchSlidesProgress && e.visibleSlides && e.visibleSlides.includes(i)
      a ||
        l ||
        (t.sourceCapabilities && t.sourceCapabilities.firesTouchEvents) ||
        (e.isHorizontal() ? (e.el.scrollLeft = 0) : (e.el.scrollTop = 0),
        requestAnimationFrame(() => {
          s ||
            (e.params.loop
              ? e.slideToLoop(e.getSlideIndexWhenGrid(parseInt(i.getAttribute('data-swiper-slide-index'))), 0)
              : r
                ? e.slideTo(e.getSlideIndexWhenGrid(parseInt(i.getAttribute('data-swiper-slide-index'), 10)), 0)
                : e.slideTo(e.getSlideIndexWhenGrid(e.slides.indexOf(i)), 0),
            (s = !1))
        }))
    },
    L = () => {
      const t = e.params.a11y
      ;(t.itemRoleDescriptionMessage && u(e.slides, t.itemRoleDescriptionMessage),
        t.slideRole && c(e.slides, t.slideRole))
      const i = e.slides.length
      t.slideLabelMessage &&
        e.slides.forEach((s, r) => {
          const n = e.params.loop ? parseInt(s.getAttribute('data-swiper-slide-index'), 10) : r
          f(s, t.slideLabelMessage.replace(/\{\{index\}\}/, n + 1).replace(/\{\{slidesLength\}\}/, i))
        })
    },
    k = () => {
      const t = e.params.a11y
      e.el.append(a)
      const i = e.el
      ;(t.containerRoleDescriptionMessage && u(i, t.containerRoleDescriptionMessage),
        t.containerMessage && f(i, t.containerMessage),
        t.containerRole && c(i, t.containerRole))
      const s = e.wrapperEl,
        n =
          t.id ||
          s.getAttribute('id') ||
          `swiper-wrapper-${(function (e = 16) {
            return 'x'.repeat(e).replace(/x/g, () => Math.round(16 * Math.random()).toString(16))
          })(16)}`
      var o
      if (
        ((o = n),
        T(s).forEach((e) => {
          e.setAttribute('id', o)
        }),
        t.wrapperLiveRegion)
      ) {
        !(function (e, t) {
          ;(e = T(e)).forEach((e) => {
            e.setAttribute('aria-live', t)
          })
        })(s, e.params.autoplay && e.params.autoplay.enabled ? 'off' : 'polite')
      }
      L()
      let { nextEl: l, prevEl: d } = e.navigation ? e.navigation : {}
      if (
        ((l = T(l)),
        (d = T(d)),
        l && l.forEach((e) => S(e, n, t.nextSlideMessage)),
        d && d.forEach((e) => S(e, n, t.prevSlideMessage)),
        y())
      ) {
        T(e.pagination.el).forEach((e) => {
          e.addEventListener('keydown', g)
        })
      }
      ;(r().addEventListener('visibilitychange', C),
        e.el.addEventListener('focus', P, !0),
        e.el.addEventListener('pointerdown', E, !0),
        e.el.addEventListener('pointerup', M, !0))
    }
  ;(i('beforeInit', () => {
    ;((a = v('span', e.params.a11y.notificationClass)),
      a.setAttribute('aria-live', 'assertive'),
      a.setAttribute('aria-atomic', 'true'))
  }),
    i('afterInit', () => {
      e.params.a11y.enabled && k()
    }),
    i('slidesLengthChange snapGridLengthChange slidesGridLengthChange', () => {
      e.params.a11y.enabled && L()
    }),
    i('fromEdge toEdge afterInit lock unlock', () => {
      e.params.a11y.enabled &&
        (function () {
          if (e.params.loop || e.params.rewind || !e.navigation) return
          const { nextEl: t, prevEl: i } = e.navigation
          ;(i && (e.isBeginning ? (m(i), p(i)) : (h(i), d(i))), t && (e.isEnd ? (m(t), p(t)) : (h(t), d(t))))
        })()
    }),
    i('paginationUpdate', () => {
      e.params.a11y.enabled &&
        (function () {
          const t = e.params.a11y
          w() &&
            e.pagination.bullets.forEach((i) => {
              ;(e.params.pagination.clickable &&
                (d(i),
                e.params.pagination.renderBullet ||
                  (c(i, 'button'), f(i, t.paginationBulletMessage.replace(/\{\{index\}\}/, b(i) + 1)))),
                i.matches(ae(e.params.pagination.bulletActiveClass))
                  ? i.setAttribute('aria-current', 'true')
                  : i.removeAttribute('aria-current'))
            })
        })()
    }),
    i('destroy', () => {
      e.params.a11y.enabled &&
        (function () {
          a && a.remove()
          let { nextEl: t, prevEl: i } = e.navigation ? e.navigation : {}
          ;((t = T(t)),
            (i = T(i)),
            t && t.forEach((e) => e.removeEventListener('keydown', g)),
            i && i.forEach((e) => e.removeEventListener('keydown', g)),
            y() &&
              T(e.pagination.el).forEach((e) => {
                e.removeEventListener('keydown', g)
              }))
          ;(r().removeEventListener('visibilitychange', C),
            e.el &&
              'string' != typeof e.el &&
              (e.el.removeEventListener('focus', P, !0),
              e.el.removeEventListener('pointerdown', E, !0),
              e.el.removeEventListener('pointerup', M, !0)))
        })()
    }))
}
function le({ swiper: e, extendParams: t, on: i, emit: s, params: n }) {
  let a, o
  ;((e.autoplay = { running: !1, paused: !1, timeLeft: 0 }),
    t({
      autoplay: {
        enabled: !1,
        delay: 3e3,
        waitForTransition: !0,
        disableOnInteraction: !1,
        stopOnLastSlide: !1,
        reverseDirection: !1,
        pauseOnMouseEnter: !1,
      },
    }))
  let l,
    d,
    p,
    c,
    u,
    f,
    m,
    h = n && n.autoplay ? n.autoplay.delay : 3e3,
    g = n && n.autoplay ? n.autoplay.delay : 3e3,
    v = new Date().getTime()
  function w(t) {
    e &&
      !e.destroyed &&
      e.wrapperEl &&
      t.target === e.wrapperEl &&
      (e.wrapperEl.removeEventListener('transitionend', w), m || (t.detail && t.detail.bySwiperTouchMove) || M())
  }
  const b = () => {
      if (e.destroyed || !e.autoplay.running) return
      e.autoplay.paused ? (d = !0) : d && ((g = l), (d = !1))
      const t = e.autoplay.paused ? l : v + g - new Date().getTime()
      ;((e.autoplay.timeLeft = t),
        s('autoplayTimeLeft', t, t / h),
        (o = requestAnimationFrame(() => {
          b()
        })))
    },
    y = () => {
      let t = e.params.autoplay.delay
      const i = (() => {
        let t
        if (
          ((t =
            e.virtual && e.params.virtual.enabled
              ? e.slides.find((e) => e.classList.contains('swiper-slide-active'))
              : e.slides[e.activeIndex]),
          !t)
        )
          return
        return parseInt(t.getAttribute('data-swiper-autoplay'), 10)
      })()
      return (!Number.isNaN(i) && i > 0 && (t = i), t)
    },
    S = (t) => {
      if (e.destroyed || !e.autoplay.running) return
      ;(cancelAnimationFrame(o), b())
      let i = t
      ;(void 0 === i && ((i = y()), (h = i), (g = i)), (l = i))
      const r = e.params.speed,
        n = () => {
          e &&
            !e.destroyed &&
            (e.params.autoplay.reverseDirection
              ? !e.isBeginning || e.params.loop || e.params.rewind
                ? (e.slidePrev(r, !0, !0), s('autoplay'))
                : e.params.autoplay.stopOnLastSlide || (e.slideTo(e.slides.length - 1, r, !0, !0), s('autoplay'))
              : !e.isEnd || e.params.loop || e.params.rewind
                ? (e.slideNext(r, !0, !0), s('autoplay'))
                : e.params.autoplay.stopOnLastSlide || (e.slideTo(0, r, !0, !0), s('autoplay')),
            e.params.cssMode &&
              ((v = new Date().getTime()),
              requestAnimationFrame(() => {
                S()
              })))
        }
      return (
        i > 0
          ? (clearTimeout(a),
            (a = setTimeout(() => {
              n()
            }, i)))
          : requestAnimationFrame(() => {
              n()
            }),
        i
      )
    },
    T = () => {
      ;((v = new Date().getTime()), (e.autoplay.running = !0), S(), s('autoplayStart'))
    },
    x = () => {
      ;((e.autoplay.running = !1), clearTimeout(a), cancelAnimationFrame(o), s('autoplayStop'))
    },
    E = (t, i) => {
      if (e.destroyed || !e.autoplay.running) return
      ;(clearTimeout(a), t || (f = !0))
      const r = () => {
        ;(s('autoplayPause'),
          e.params.autoplay.waitForTransition ? e.wrapperEl.addEventListener('transitionend', w) : M())
      }
      if (((e.autoplay.paused = !0), i)) return void r()
      const n = l || e.params.autoplay.delay
      ;((l = n - (new Date().getTime() - v)), (e.isEnd && l < 0 && !e.params.loop) || (l < 0 && (l = 0), r()))
    },
    M = () => {
      ;(e.isEnd && l < 0 && !e.params.loop) ||
        e.destroyed ||
        !e.autoplay.running ||
        ((v = new Date().getTime()), f ? ((f = !1), S(l)) : S(), (e.autoplay.paused = !1), s('autoplayResume'))
    },
    C = () => {
      if (e.destroyed || !e.autoplay.running) return
      const t = r()
      ;('hidden' === t.visibilityState && ((f = !0), E(!0)), 'visible' === t.visibilityState && M())
    },
    P = (t) => {
      'mouse' === t.pointerType && ((f = !0), (m = !0), e.animating || e.autoplay.paused || E(!0))
    },
    L = (t) => {
      'mouse' === t.pointerType && ((m = !1), e.autoplay.paused && M())
    }
  ;(i('init', () => {
    e.params.autoplay.enabled &&
      (e.params.autoplay.pauseOnMouseEnter &&
        (e.el.addEventListener('pointerenter', P), e.el.addEventListener('pointerleave', L)),
      r().addEventListener('visibilitychange', C),
      T())
  }),
    i('destroy', () => {
      ;(e.el &&
        'string' != typeof e.el &&
        (e.el.removeEventListener('pointerenter', P), e.el.removeEventListener('pointerleave', L)),
        r().removeEventListener('visibilitychange', C),
        e.autoplay.running && x())
    }),
    i('_freeModeStaticRelease', () => {
      ;(c || f) && M()
    }),
    i('_freeModeNoMomentumRelease', () => {
      e.params.autoplay.disableOnInteraction ? x() : E(!0, !0)
    }),
    i('beforeTransitionStart', (t, i, s) => {
      !e.destroyed && e.autoplay.running && (s || !e.params.autoplay.disableOnInteraction ? E(!0, !0) : x())
    }),
    i('sliderFirstMove', () => {
      !e.destroyed &&
        e.autoplay.running &&
        (e.params.autoplay.disableOnInteraction
          ? x()
          : ((p = !0),
            (c = !1),
            (f = !1),
            (u = setTimeout(() => {
              ;((f = !0), (c = !0), E(!0))
            }, 200))))
    }),
    i('touchEnd', () => {
      if (!e.destroyed && e.autoplay.running && p) {
        if ((clearTimeout(u), clearTimeout(a), e.params.autoplay.disableOnInteraction)) return ((c = !1), void (p = !1))
        ;(c && e.params.cssMode && M(), (c = !1), (p = !1))
      }
    }),
    i('slideChange', () => {
      !e.destroyed && e.autoplay.running && e.autoplay.paused && ((l = y()), (h = y()))
    }),
    Object.assign(e.autoplay, { start: T, stop: x, pause: E, resume: M }))
}
e(
  ':root{--swiper-theme-color:#007aff}:host{display:block;margin-left:auto;margin-right:auto;position:relative;z-index:1}.swiper{display:block;list-style:none;margin-left:auto;margin-right:auto;overflow:hidden;padding:0;position:relative;z-index:1}.swiper-vertical>.swiper-wrapper{flex-direction:column}.swiper-wrapper{box-sizing:content-box;display:flex;height:100%;position:relative;transition-property:transform;transition-timing-function:var(--swiper-wrapper-transition-timing-function,initial);width:100%;z-index:1}.swiper-android .swiper-slide,.swiper-ios .swiper-slide,.swiper-wrapper{transform:translateZ(0)}.swiper-horizontal{touch-action:pan-y}.swiper-vertical{touch-action:pan-x}.swiper-slide{display:block;flex-shrink:0;height:100%;position:relative;transition-property:transform;width:100%}.swiper-slide-invisible-blank{visibility:hidden}.swiper-autoheight,.swiper-autoheight .swiper-slide{height:auto}.swiper-autoheight .swiper-wrapper{align-items:flex-start;transition-property:transform,height}.swiper-backface-hidden .swiper-slide{backface-visibility:hidden;transform:translateZ(0)}.swiper-3d.swiper-css-mode .swiper-wrapper{perspective:1200px}.swiper-3d .swiper-wrapper{transform-style:preserve-3d}.swiper-3d{perspective:1200px;.swiper-cube-shadow,.swiper-slide{transform-style:preserve-3d}}.swiper-css-mode{>.swiper-wrapper{-ms-overflow-style:none;overflow:auto;scrollbar-width:none;&::-webkit-scrollbar{display:none}}>.swiper-wrapper>.swiper-slide{scroll-snap-align:start start}&.swiper-horizontal{>.swiper-wrapper{scroll-snap-type:x mandatory}>.swiper-wrapper>.swiper-slide:first-child{margin-inline-start:var(--swiper-slides-offset-before);scroll-margin-inline-start:var(--swiper-slides-offset-before)}>.swiper-wrapper>.swiper-slide:last-child{margin-inline-end:var(--swiper-slides-offset-after)}}&.swiper-vertical{>.swiper-wrapper{scroll-snap-type:y mandatory}>.swiper-wrapper>.swiper-slide:first-child{margin-block-start:var(--swiper-slides-offset-before);scroll-margin-block-start:var(--swiper-slides-offset-before)}>.swiper-wrapper>.swiper-slide:last-child{margin-block-end:var(--swiper-slides-offset-after)}}&.swiper-free-mode{>.swiper-wrapper{scroll-snap-type:none}>.swiper-wrapper>.swiper-slide{scroll-snap-align:none}}&.swiper-centered{>.swiper-wrapper:before{content:"";flex-shrink:0;order:9999}>.swiper-wrapper>.swiper-slide{scroll-snap-align:center center;scroll-snap-stop:always}}&.swiper-centered.swiper-horizontal{>.swiper-wrapper>.swiper-slide:first-child{margin-inline-start:var(--swiper-centered-offset-before)}>.swiper-wrapper:before{height:100%;min-height:1px;width:var(--swiper-centered-offset-after)}}&.swiper-centered.swiper-vertical{>.swiper-wrapper>.swiper-slide:first-child{margin-block-start:var(--swiper-centered-offset-before)}>.swiper-wrapper:before{height:var(--swiper-centered-offset-after);min-width:1px;width:100%}}}.swiper-3d{.swiper-slide-shadow,.swiper-slide-shadow-bottom,.swiper-slide-shadow-left,.swiper-slide-shadow-right,.swiper-slide-shadow-top{height:100%;left:0;pointer-events:none;position:absolute;top:0;width:100%;z-index:10}.swiper-slide-shadow{background:rgba(0,0,0,.15)}.swiper-slide-shadow-left{background-image:linear-gradient(270deg,rgba(0,0,0,.5),transparent)}.swiper-slide-shadow-right{background-image:linear-gradient(90deg,rgba(0,0,0,.5),transparent)}.swiper-slide-shadow-top{background-image:linear-gradient(0deg,rgba(0,0,0,.5),transparent)}.swiper-slide-shadow-bottom{background-image:linear-gradient(180deg,rgba(0,0,0,.5),transparent)}}.swiper-lazy-preloader{border:4px solid var(--swiper-preloader-color,var(--swiper-theme-color));border-radius:50%;border-top:4px solid transparent;box-sizing:border-box;height:42px;left:50%;margin-left:-21px;margin-top:-21px;position:absolute;top:50%;transform-origin:50%;width:42px;z-index:10}.swiper-watch-progress .swiper-slide-visible,.swiper:not(.swiper-watch-progress){.swiper-lazy-preloader{animation:swiper-preloader-spin 1s linear infinite}}.swiper-lazy-preloader-white{--swiper-preloader-color:#fff}.swiper-lazy-preloader-black{--swiper-preloader-color:#000}@keyframes swiper-preloader-spin{0%{transform:rotate(0deg)}to{transform:rotate(1turn)}}',
  { insertAt: 'top' }
)
e(
  ':root{--swiper-navigation-size:44px}.swiper-button-next,.swiper-button-prev{align-items:center;color:var(--swiper-navigation-color,var(--swiper-theme-color));cursor:pointer;display:flex;height:var(--swiper-navigation-size);justify-content:center;position:absolute;width:var(--swiper-navigation-size);z-index:10;&.swiper-button-disabled{cursor:auto;opacity:.35;pointer-events:none}&.swiper-button-hidden{cursor:auto;opacity:0;pointer-events:none}.swiper-navigation-disabled &{display:none!important}svg{fill:currentColor;height:100%;object-fit:contain;pointer-events:none;transform-origin:center;width:100%}}.swiper-button-lock{display:none}.swiper-button-next,.swiper-button-prev{margin-top:calc(0px - var(--swiper-navigation-size)/2);top:var(--swiper-navigation-top-offset,50%)}.swiper-button-prev{left:var(--swiper-navigation-sides-offset,4px);right:auto;.swiper-navigation-icon{transform:rotate(180deg)}}.swiper-button-next{left:auto;right:var(--swiper-navigation-sides-offset,4px)}.swiper-horizontal{.swiper-button-next,.swiper-button-prev,~.swiper-button-next,~.swiper-button-prev{margin-left:0;margin-top:calc(0px - var(--swiper-navigation-size)/2);top:var(--swiper-navigation-top-offset,50%)}&.swiper-rtl .swiper-button-next,&.swiper-rtl~.swiper-button-next,&~.swiper-button-prev,.swiper-button-prev{left:var(--swiper-navigation-sides-offset,4px);right:auto}&.swiper-rtl .swiper-button-prev,&.swiper-rtl~.swiper-button-prev,&~.swiper-button-next,.swiper-button-next{left:auto;right:var(--swiper-navigation-sides-offset,4px)}&.swiper-rtl .swiper-button-next,&.swiper-rtl~.swiper-button-next,&~.swiper-button-prev,.swiper-button-prev{.swiper-navigation-icon{transform:rotate(180deg)}}&.swiper-rtl .swiper-button-prev,&.swiper-rtl~.swiper-button-prev{.swiper-navigation-icon{transform:rotate(0deg)}}}.swiper-vertical{.swiper-button-next,.swiper-button-prev,~.swiper-button-next,~.swiper-button-prev{left:var(--swiper-navigation-top-offset,50%);margin-left:calc(0px - var(--swiper-navigation-size)/2);margin-top:0;right:auto}.swiper-button-prev,~.swiper-button-prev{bottom:auto;top:var(--swiper-navigation-sides-offset,4px);.swiper-navigation-icon{transform:rotate(-90deg)}}.swiper-button-next,~.swiper-button-next{bottom:var(--swiper-navigation-sides-offset,4px);top:auto;.swiper-navigation-icon{transform:rotate(90deg)}}}',
  { insertAt: 'top' }
)
function de(e) {
  const t = e.closest('.testimonials_component') || document,
    i = t.querySelector('[data-slider-arrow="next"]'),
    s = t.querySelector('[data-slider-arrow="prev"]')
  i &&
    s &&
    new ie(e, {
      modules: [ne, le, oe, se],
      loop: !0,
      slidesPerView: 1.1,
      spaceBetween: 24,
      a11y: { prevSlideMessage: 'Previous testimonial', nextSlideMessage: 'Next testimonial' },
      keyboard: { enabled: !0, onlyInViewport: !0 },
      navigation: { nextEl: i, prevEl: s },
      breakpoints: {
        768: { slidesPerView: 2.1, spaceBetween: 48, autoplay: { delay: 6e3, disableOnInteraction: !1 } },
      },
    })
}
e('.swiper .swiper-notification{left:0;opacity:0;pointer-events:none;position:absolute;top:0;z-index:-1000}', {
  insertAt: 'top',
})
export { de as default }
