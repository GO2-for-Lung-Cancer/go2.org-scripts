import { s as e } from './style-inject.es-BnTDb6vU.js'
var t = 'top',
  n = 'bottom',
  r = 'right',
  o = 'left',
  i = 'auto',
  a = [t, n, r, o],
  s = 'start',
  c = 'end',
  p = 'viewport',
  u = 'popper',
  f = a.reduce(function (e, t) {
    return e.concat([t + '-' + s, t + '-' + c])
  }, []),
  d = [].concat(a, [i]).reduce(function (e, t) {
    return e.concat([t, t + '-' + s, t + '-' + c])
  }, []),
  l = ['beforeRead', 'read', 'afterRead', 'beforeMain', 'main', 'afterMain', 'beforeWrite', 'write', 'afterWrite']
function m(e) {
  return e ? (e.nodeName || '').toLowerCase() : null
}
function h(e) {
  if (null == e) return window
  if ('[object Window]' !== e.toString()) {
    var t = e.ownerDocument
    return (t && t.defaultView) || window
  }
  return e
}
function v(e) {
  return e instanceof h(e).Element || e instanceof Element
}
function b(e) {
  return e instanceof h(e).HTMLElement || e instanceof HTMLElement
}
function g(e) {
  return 'undefined' != typeof ShadowRoot && (e instanceof h(e).ShadowRoot || e instanceof ShadowRoot)
}
var y = {
  name: 'applyStyles',
  enabled: !0,
  phase: 'write',
  fn: function (e) {
    var t = e.state
    Object.keys(t.elements).forEach(function (e) {
      var n = t.styles[e] || {},
        r = t.attributes[e] || {},
        o = t.elements[e]
      b(o) &&
        m(o) &&
        (Object.assign(o.style, n),
        Object.keys(r).forEach(function (e) {
          var t = r[e]
          !1 === t ? o.removeAttribute(e) : o.setAttribute(e, !0 === t ? '' : t)
        }))
    })
  },
  effect: function (e) {
    var t = e.state,
      n = {
        popper: { position: t.options.strategy, left: '0', top: '0', margin: '0' },
        arrow: { position: 'absolute' },
        reference: {},
      }
    return (
      Object.assign(t.elements.popper.style, n.popper),
      (t.styles = n),
      t.elements.arrow && Object.assign(t.elements.arrow.style, n.arrow),
      function () {
        Object.keys(t.elements).forEach(function (e) {
          var r = t.elements[e],
            o = t.attributes[e] || {},
            i = Object.keys(t.styles.hasOwnProperty(e) ? t.styles[e] : n[e]).reduce(function (e, t) {
              return ((e[t] = ''), e)
            }, {})
          b(r) &&
            m(r) &&
            (Object.assign(r.style, i),
            Object.keys(o).forEach(function (e) {
              r.removeAttribute(e)
            }))
        })
      }
    )
  },
  requires: ['computeStyles'],
}
function x(e) {
  return e.split('-')[0]
}
var w = Math.max,
  O = Math.min,
  E = Math.round
function A() {
  var e = navigator.userAgentData
  return null != e && e.brands && Array.isArray(e.brands)
    ? e.brands
        .map(function (e) {
          return e.brand + '/' + e.version
        })
        .join(' ')
    : navigator.userAgent
}
function T() {
  return !/^((?!chrome|android).)*safari/i.test(A())
}
function j(e, t, n) {
  ;(void 0 === t && (t = !1), void 0 === n && (n = !1))
  var r = e.getBoundingClientRect(),
    o = 1,
    i = 1
  t &&
    b(e) &&
    ((o = (e.offsetWidth > 0 && E(r.width) / e.offsetWidth) || 1),
    (i = (e.offsetHeight > 0 && E(r.height) / e.offsetHeight) || 1))
  var a = (v(e) ? h(e) : window).visualViewport,
    s = !T() && n,
    c = (r.left + (s && a ? a.offsetLeft : 0)) / o,
    p = (r.top + (s && a ? a.offsetTop : 0)) / i,
    u = r.width / o,
    f = r.height / i
  return { width: u, height: f, top: p, right: c + u, bottom: p + f, left: c, x: c, y: p }
}
function L(e) {
  var t = j(e),
    n = e.offsetWidth,
    r = e.offsetHeight
  return (
    Math.abs(t.width - n) <= 1 && (n = t.width),
    Math.abs(t.height - r) <= 1 && (r = t.height),
    { x: e.offsetLeft, y: e.offsetTop, width: n, height: r }
  )
}
function D(e, t) {
  var n = t.getRootNode && t.getRootNode()
  if (e.contains(t)) return !0
  if (n && g(n)) {
    var r = t
    do {
      if (r && e.isSameNode(r)) return !0
      r = r.parentNode || r.host
    } while (r)
  }
  return !1
}
function C(e) {
  return h(e).getComputedStyle(e)
}
function k(e) {
  return ['table', 'td', 'th'].indexOf(m(e)) >= 0
}
function S(e) {
  return ((v(e) ? e.ownerDocument : e.document) || window.document).documentElement
}
function V(e) {
  return 'html' === m(e) ? e : e.assignedSlot || e.parentNode || (g(e) ? e.host : null) || S(e)
}
function M(e) {
  return b(e) && 'fixed' !== C(e).position ? e.offsetParent : null
}
function H(e) {
  for (var t = h(e), n = M(e); n && k(n) && 'static' === C(n).position; ) n = M(n)
  return n && ('html' === m(n) || ('body' === m(n) && 'static' === C(n).position))
    ? t
    : n ||
        (function (e) {
          var t = /firefox/i.test(A())
          if (/Trident/i.test(A()) && b(e) && 'fixed' === C(e).position) return null
          var n = V(e)
          for (g(n) && (n = n.host); b(n) && ['html', 'body'].indexOf(m(n)) < 0; ) {
            var r = C(n)
            if (
              'none' !== r.transform ||
              'none' !== r.perspective ||
              'paint' === r.contain ||
              -1 !== ['transform', 'perspective'].indexOf(r.willChange) ||
              (t && 'filter' === r.willChange) ||
              (t && r.filter && 'none' !== r.filter)
            )
              return n
            n = n.parentNode
          }
          return null
        })(e) ||
        t
}
function W(e) {
  return ['top', 'bottom'].indexOf(e) >= 0 ? 'x' : 'y'
}
function N(e, t, n) {
  return w(e, O(t, n))
}
function P(e) {
  return Object.assign({}, { top: 0, right: 0, bottom: 0, left: 0 }, e)
}
function R(e, t) {
  return t.reduce(function (t, n) {
    return ((t[n] = e), t)
  }, {})
}
var B = {
  name: 'arrow',
  enabled: !0,
  phase: 'main',
  fn: function (e) {
    var i,
      s = e.state,
      c = e.name,
      p = e.options,
      u = s.elements.arrow,
      f = s.modifiersData.popperOffsets,
      d = x(s.placement),
      l = W(d),
      m = [o, r].indexOf(d) >= 0 ? 'height' : 'width'
    if (u && f) {
      var h = (function (e, t) {
          return P(
            'number' !=
              typeof (e = 'function' == typeof e ? e(Object.assign({}, t.rects, { placement: t.placement })) : e)
              ? e
              : R(e, a)
          )
        })(p.padding, s),
        v = L(u),
        b = 'y' === l ? t : o,
        g = 'y' === l ? n : r,
        y = s.rects.reference[m] + s.rects.reference[l] - f[l] - s.rects.popper[m],
        w = f[l] - s.rects.reference[l],
        O = H(u),
        E = O ? ('y' === l ? O.clientHeight || 0 : O.clientWidth || 0) : 0,
        A = y / 2 - w / 2,
        T = h[b],
        j = E - v[m] - h[g],
        D = E / 2 - v[m] / 2 + A,
        C = N(T, D, j),
        k = l
      s.modifiersData[c] = (((i = {})[k] = C), (i.centerOffset = C - D), i)
    }
  },
  effect: function (e) {
    var t = e.state,
      n = e.options.element,
      r = void 0 === n ? '[data-popper-arrow]' : n
    null != r &&
      ('string' != typeof r || (r = t.elements.popper.querySelector(r))) &&
      D(t.elements.popper, r) &&
      (t.elements.arrow = r)
  },
  requires: ['popperOffsets'],
  requiresIfExists: ['preventOverflow'],
}
function I(e) {
  return e.split('-')[1]
}
var q = { top: 'auto', right: 'auto', bottom: 'auto', left: 'auto' }
function _(e) {
  var i,
    a = e.popper,
    s = e.popperRect,
    p = e.placement,
    u = e.variation,
    f = e.offsets,
    d = e.position,
    l = e.gpuAcceleration,
    m = e.adaptive,
    v = e.roundOffsets,
    b = e.isFixed,
    g = f.x,
    y = void 0 === g ? 0 : g,
    x = f.y,
    w = void 0 === x ? 0 : x,
    O = 'function' == typeof v ? v({ x: y, y: w }) : { x: y, y: w }
  ;((y = O.x), (w = O.y))
  var A = f.hasOwnProperty('x'),
    T = f.hasOwnProperty('y'),
    j = o,
    L = t,
    D = window
  if (m) {
    var k = H(a),
      V = 'clientHeight',
      M = 'clientWidth'
    if (
      (k === h(a) &&
        'static' !== C((k = S(a))).position &&
        'absolute' === d &&
        ((V = 'scrollHeight'), (M = 'scrollWidth')),
      p === t || ((p === o || p === r) && u === c))
    )
      ((L = n),
        (w -= (b && k === D && D.visualViewport ? D.visualViewport.height : k[V]) - s.height),
        (w *= l ? 1 : -1))
    if (p === o || ((p === t || p === n) && u === c))
      ((j = r), (y -= (b && k === D && D.visualViewport ? D.visualViewport.width : k[M]) - s.width), (y *= l ? 1 : -1))
  }
  var W,
    N = Object.assign({ position: d }, m && q),
    P =
      !0 === v
        ? (function (e, t) {
            var n = e.x,
              r = e.y,
              o = t.devicePixelRatio || 1
            return { x: E(n * o) / o || 0, y: E(r * o) / o || 0 }
          })({ x: y, y: w }, h(a))
        : { x: y, y: w }
  return (
    (y = P.x),
    (w = P.y),
    l
      ? Object.assign(
          {},
          N,
          (((W = {})[L] = T ? '0' : ''),
          (W[j] = A ? '0' : ''),
          (W.transform =
            (D.devicePixelRatio || 1) <= 1
              ? 'translate(' + y + 'px, ' + w + 'px)'
              : 'translate3d(' + y + 'px, ' + w + 'px, 0)'),
          W)
        )
      : Object.assign({}, N, (((i = {})[L] = T ? w + 'px' : ''), (i[j] = A ? y + 'px' : ''), (i.transform = ''), i))
  )
}
var U = { passive: !0 }
var F = { left: 'right', right: 'left', bottom: 'top', top: 'bottom' }
function $(e) {
  return e.replace(/left|right|bottom|top/g, function (e) {
    return F[e]
  })
}
var z = { start: 'end', end: 'start' }
function X(e) {
  return e.replace(/start|end/g, function (e) {
    return z[e]
  })
}
function Y(e) {
  var t = h(e)
  return { scrollLeft: t.pageXOffset, scrollTop: t.pageYOffset }
}
function J(e) {
  return j(S(e)).left + Y(e).scrollLeft
}
function Z(e) {
  var t = C(e),
    n = t.overflow,
    r = t.overflowX,
    o = t.overflowY
  return /auto|scroll|overlay|hidden/.test(n + o + r)
}
function G(e) {
  return ['html', 'body', '#document'].indexOf(m(e)) >= 0 ? e.ownerDocument.body : b(e) && Z(e) ? e : G(V(e))
}
function K(e, t) {
  var n
  void 0 === t && (t = [])
  var r = G(e),
    o = r === (null == (n = e.ownerDocument) ? void 0 : n.body),
    i = h(r),
    a = o ? [i].concat(i.visualViewport || [], Z(r) ? r : []) : r,
    s = t.concat(a)
  return o ? s : s.concat(K(V(a)))
}
function Q(e) {
  return Object.assign({}, e, { left: e.x, top: e.y, right: e.x + e.width, bottom: e.y + e.height })
}
function ee(e, t, n) {
  return t === p
    ? Q(
        (function (e, t) {
          var n = h(e),
            r = S(e),
            o = n.visualViewport,
            i = r.clientWidth,
            a = r.clientHeight,
            s = 0,
            c = 0
          if (o) {
            ;((i = o.width), (a = o.height))
            var p = T()
            ;(p || (!p && 'fixed' === t)) && ((s = o.offsetLeft), (c = o.offsetTop))
          }
          return { width: i, height: a, x: s + J(e), y: c }
        })(e, n)
      )
    : v(t)
      ? (function (e, t) {
          var n = j(e, !1, 'fixed' === t)
          return (
            (n.top = n.top + e.clientTop),
            (n.left = n.left + e.clientLeft),
            (n.bottom = n.top + e.clientHeight),
            (n.right = n.left + e.clientWidth),
            (n.width = e.clientWidth),
            (n.height = e.clientHeight),
            (n.x = n.left),
            (n.y = n.top),
            n
          )
        })(t, n)
      : Q(
          (function (e) {
            var t,
              n = S(e),
              r = Y(e),
              o = null == (t = e.ownerDocument) ? void 0 : t.body,
              i = w(n.scrollWidth, n.clientWidth, o ? o.scrollWidth : 0, o ? o.clientWidth : 0),
              a = w(n.scrollHeight, n.clientHeight, o ? o.scrollHeight : 0, o ? o.clientHeight : 0),
              s = -r.scrollLeft + J(e),
              c = -r.scrollTop
            return (
              'rtl' === C(o || n).direction && (s += w(n.clientWidth, o ? o.clientWidth : 0) - i),
              { width: i, height: a, x: s, y: c }
            )
          })(S(e))
        )
}
function te(e, t, n, r) {
  var o =
      'clippingParents' === t
        ? (function (e) {
            var t = K(V(e)),
              n = ['absolute', 'fixed'].indexOf(C(e).position) >= 0 && b(e) ? H(e) : e
            return v(n)
              ? t.filter(function (e) {
                  return v(e) && D(e, n) && 'body' !== m(e)
                })
              : []
          })(e)
        : [].concat(t),
    i = [].concat(o, [n]),
    a = i[0],
    s = i.reduce(
      function (t, n) {
        var o = ee(e, n, r)
        return (
          (t.top = w(o.top, t.top)),
          (t.right = O(o.right, t.right)),
          (t.bottom = O(o.bottom, t.bottom)),
          (t.left = w(o.left, t.left)),
          t
        )
      },
      ee(e, a, r)
    )
  return ((s.width = s.right - s.left), (s.height = s.bottom - s.top), (s.x = s.left), (s.y = s.top), s)
}
function ne(e) {
  var i,
    a = e.reference,
    p = e.element,
    u = e.placement,
    f = u ? x(u) : null,
    d = u ? I(u) : null,
    l = a.x + a.width / 2 - p.width / 2,
    m = a.y + a.height / 2 - p.height / 2
  switch (f) {
    case t:
      i = { x: l, y: a.y - p.height }
      break
    case n:
      i = { x: l, y: a.y + a.height }
      break
    case r:
      i = { x: a.x + a.width, y: m }
      break
    case o:
      i = { x: a.x - p.width, y: m }
      break
    default:
      i = { x: a.x, y: a.y }
  }
  var h = f ? W(f) : null
  if (null != h) {
    var v = 'y' === h ? 'height' : 'width'
    switch (d) {
      case s:
        i[h] = i[h] - (a[v] / 2 - p[v] / 2)
        break
      case c:
        i[h] = i[h] + (a[v] / 2 - p[v] / 2)
    }
  }
  return i
}
function re(e, o) {
  void 0 === o && (o = {})
  var i = o,
    s = i.placement,
    c = void 0 === s ? e.placement : s,
    f = i.strategy,
    d = void 0 === f ? e.strategy : f,
    l = i.boundary,
    m = void 0 === l ? 'clippingParents' : l,
    h = i.rootBoundary,
    b = void 0 === h ? p : h,
    g = i.elementContext,
    y = void 0 === g ? u : g,
    x = i.altBoundary,
    w = void 0 !== x && x,
    O = i.padding,
    E = void 0 === O ? 0 : O,
    A = P('number' != typeof E ? E : R(E, a)),
    T = y === u ? 'reference' : u,
    L = e.rects.popper,
    D = e.elements[w ? T : y],
    C = te(v(D) ? D : D.contextElement || S(e.elements.popper), m, b, d),
    k = j(e.elements.reference),
    V = ne({ reference: k, element: L, placement: c }),
    M = Q(Object.assign({}, L, V)),
    H = y === u ? M : k,
    W = {
      top: C.top - H.top + A.top,
      bottom: H.bottom - C.bottom + A.bottom,
      left: C.left - H.left + A.left,
      right: H.right - C.right + A.right,
    },
    N = e.modifiersData.offset
  if (y === u && N) {
    var B = N[c]
    Object.keys(W).forEach(function (e) {
      var o = [r, n].indexOf(e) >= 0 ? 1 : -1,
        i = [t, n].indexOf(e) >= 0 ? 'y' : 'x'
      W[e] += B[i] * o
    })
  }
  return W
}
function oe(e, t) {
  void 0 === t && (t = {})
  var n = t,
    r = n.placement,
    o = n.boundary,
    i = n.rootBoundary,
    s = n.padding,
    c = n.flipVariations,
    p = n.allowedAutoPlacements,
    u = void 0 === p ? d : p,
    l = I(r),
    m = l
      ? c
        ? f
        : f.filter(function (e) {
            return I(e) === l
          })
      : a,
    h = m.filter(function (e) {
      return u.indexOf(e) >= 0
    })
  0 === h.length && (h = m)
  var v = h.reduce(function (t, n) {
    return ((t[n] = re(e, { placement: n, boundary: o, rootBoundary: i, padding: s })[x(n)]), t)
  }, {})
  return Object.keys(v).sort(function (e, t) {
    return v[e] - v[t]
  })
}
var ie = {
  name: 'flip',
  enabled: !0,
  phase: 'main',
  fn: function (e) {
    var a = e.state,
      c = e.options,
      p = e.name
    if (!a.modifiersData[p]._skip) {
      for (
        var u = c.mainAxis,
          f = void 0 === u || u,
          d = c.altAxis,
          l = void 0 === d || d,
          m = c.fallbackPlacements,
          h = c.padding,
          v = c.boundary,
          b = c.rootBoundary,
          g = c.altBoundary,
          y = c.flipVariations,
          w = void 0 === y || y,
          O = c.allowedAutoPlacements,
          E = a.options.placement,
          A = x(E),
          T =
            m ||
            (A === E || !w
              ? [$(E)]
              : (function (e) {
                  if (x(e) === i) return []
                  var t = $(e)
                  return [X(e), t, X(t)]
                })(E)),
          j = [E].concat(T).reduce(function (e, t) {
            return e.concat(
              x(t) === i
                ? oe(a, {
                    placement: t,
                    boundary: v,
                    rootBoundary: b,
                    padding: h,
                    flipVariations: w,
                    allowedAutoPlacements: O,
                  })
                : t
            )
          }, []),
          L = a.rects.reference,
          D = a.rects.popper,
          C = new Map(),
          k = !0,
          S = j[0],
          V = 0;
        V < j.length;
        V++
      ) {
        var M = j[V],
          H = x(M),
          W = I(M) === s,
          N = [t, n].indexOf(H) >= 0,
          P = N ? 'width' : 'height',
          R = re(a, { placement: M, boundary: v, rootBoundary: b, altBoundary: g, padding: h }),
          B = N ? (W ? r : o) : W ? n : t
        L[P] > D[P] && (B = $(B))
        var q = $(B),
          _ = []
        if (
          (f && _.push(R[H] <= 0),
          l && _.push(R[B] <= 0, R[q] <= 0),
          _.every(function (e) {
            return e
          }))
        ) {
          ;((S = M), (k = !1))
          break
        }
        C.set(M, _)
      }
      if (k)
        for (
          var U = function (e) {
              var t = j.find(function (t) {
                var n = C.get(t)
                if (n)
                  return n.slice(0, e).every(function (e) {
                    return e
                  })
              })
              if (t) return ((S = t), 'break')
            },
            F = w ? 3 : 1;
          F > 0;
          F--
        ) {
          if ('break' === U(F)) break
        }
      a.placement !== S && ((a.modifiersData[p]._skip = !0), (a.placement = S), (a.reset = !0))
    }
  },
  requiresIfExists: ['offset'],
  data: { _skip: !1 },
}
function ae(e, t, n) {
  return (
    void 0 === n && (n = { x: 0, y: 0 }),
    {
      top: e.top - t.height - n.y,
      right: e.right - t.width + n.x,
      bottom: e.bottom - t.height + n.y,
      left: e.left - t.width - n.x,
    }
  )
}
function se(e) {
  return [t, r, n, o].some(function (t) {
    return e[t] >= 0
  })
}
var ce = {
  name: 'offset',
  enabled: !0,
  phase: 'main',
  requires: ['popperOffsets'],
  fn: function (e) {
    var n = e.state,
      i = e.options,
      a = e.name,
      s = i.offset,
      c = void 0 === s ? [0, 0] : s,
      p = d.reduce(function (e, i) {
        return (
          (e[i] = (function (e, n, i) {
            var a = x(e),
              s = [o, t].indexOf(a) >= 0 ? -1 : 1,
              c = 'function' == typeof i ? i(Object.assign({}, n, { placement: e })) : i,
              p = c[0],
              u = c[1]
            return ((p = p || 0), (u = (u || 0) * s), [o, r].indexOf(a) >= 0 ? { x: u, y: p } : { x: p, y: u })
          })(i, n.rects, c)),
          e
        )
      }, {}),
      u = p[n.placement],
      f = u.x,
      l = u.y
    ;(null != n.modifiersData.popperOffsets &&
      ((n.modifiersData.popperOffsets.x += f), (n.modifiersData.popperOffsets.y += l)),
      (n.modifiersData[a] = p))
  },
}
var pe = {
  name: 'preventOverflow',
  enabled: !0,
  phase: 'main',
  fn: function (e) {
    var i = e.state,
      a = e.options,
      c = e.name,
      p = a.mainAxis,
      u = void 0 === p || p,
      f = a.altAxis,
      d = void 0 !== f && f,
      l = a.boundary,
      m = a.rootBoundary,
      h = a.altBoundary,
      v = a.padding,
      b = a.tether,
      g = void 0 === b || b,
      y = a.tetherOffset,
      E = void 0 === y ? 0 : y,
      A = re(i, { boundary: l, rootBoundary: m, padding: v, altBoundary: h }),
      T = x(i.placement),
      j = I(i.placement),
      D = !j,
      C = W(T),
      k = 'x' === C ? 'y' : 'x',
      S = i.modifiersData.popperOffsets,
      V = i.rects.reference,
      M = i.rects.popper,
      P = 'function' == typeof E ? E(Object.assign({}, i.rects, { placement: i.placement })) : E,
      R = 'number' == typeof P ? { mainAxis: P, altAxis: P } : Object.assign({ mainAxis: 0, altAxis: 0 }, P),
      B = i.modifiersData.offset ? i.modifiersData.offset[i.placement] : null,
      q = { x: 0, y: 0 }
    if (S) {
      if (u) {
        var _,
          U = 'y' === C ? t : o,
          F = 'y' === C ? n : r,
          $ = 'y' === C ? 'height' : 'width',
          z = S[C],
          X = z + A[U],
          Y = z - A[F],
          J = g ? -M[$] / 2 : 0,
          Z = j === s ? V[$] : M[$],
          G = j === s ? -M[$] : -V[$],
          K = i.elements.arrow,
          Q = g && K ? L(K) : { width: 0, height: 0 },
          ee = i.modifiersData['arrow#persistent']
            ? i.modifiersData['arrow#persistent'].padding
            : { top: 0, right: 0, bottom: 0, left: 0 },
          te = ee[U],
          ne = ee[F],
          oe = N(0, V[$], Q[$]),
          ie = D ? V[$] / 2 - J - oe - te - R.mainAxis : Z - oe - te - R.mainAxis,
          ae = D ? -V[$] / 2 + J + oe + ne + R.mainAxis : G + oe + ne + R.mainAxis,
          se = i.elements.arrow && H(i.elements.arrow),
          ce = se ? ('y' === C ? se.clientTop || 0 : se.clientLeft || 0) : 0,
          pe = null != (_ = null == B ? void 0 : B[C]) ? _ : 0,
          ue = z + ae - pe,
          fe = N(g ? O(X, z + ie - pe - ce) : X, z, g ? w(Y, ue) : Y)
        ;((S[C] = fe), (q[C] = fe - z))
      }
      if (d) {
        var de,
          le = 'x' === C ? t : o,
          me = 'x' === C ? n : r,
          he = S[k],
          ve = 'y' === k ? 'height' : 'width',
          be = he + A[le],
          ge = he - A[me],
          ye = -1 !== [t, o].indexOf(T),
          xe = null != (de = null == B ? void 0 : B[k]) ? de : 0,
          we = ye ? be : he - V[ve] - M[ve] - xe + R.altAxis,
          Oe = ye ? he + V[ve] + M[ve] - xe - R.altAxis : ge,
          Ee =
            g && ye
              ? (function (e, t, n) {
                  var r = N(e, t, n)
                  return r > n ? n : r
                })(we, he, Oe)
              : N(g ? we : be, he, g ? Oe : ge)
        ;((S[k] = Ee), (q[k] = Ee - he))
      }
      i.modifiersData[c] = q
    }
  },
  requiresIfExists: ['offset'],
}
function ue(e, t, n) {
  void 0 === n && (n = !1)
  var r,
    o,
    i = b(t),
    a =
      b(t) &&
      (function (e) {
        var t = e.getBoundingClientRect(),
          n = E(t.width) / e.offsetWidth || 1,
          r = E(t.height) / e.offsetHeight || 1
        return 1 !== n || 1 !== r
      })(t),
    s = S(t),
    c = j(e, a, n),
    p = { scrollLeft: 0, scrollTop: 0 },
    u = { x: 0, y: 0 }
  return (
    (i || (!i && !n)) &&
      (('body' !== m(t) || Z(s)) &&
        (p = (r = t) !== h(r) && b(r) ? { scrollLeft: (o = r).scrollLeft, scrollTop: o.scrollTop } : Y(r)),
      b(t) ? (((u = j(t, !0)).x += t.clientLeft), (u.y += t.clientTop)) : s && (u.x = J(s))),
    { x: c.left + p.scrollLeft - u.x, y: c.top + p.scrollTop - u.y, width: c.width, height: c.height }
  )
}
function fe(e) {
  var t = new Map(),
    n = new Set(),
    r = []
  function o(e) {
    ;(n.add(e.name),
      [].concat(e.requires || [], e.requiresIfExists || []).forEach(function (e) {
        if (!n.has(e)) {
          var r = t.get(e)
          r && o(r)
        }
      }),
      r.push(e))
  }
  return (
    e.forEach(function (e) {
      t.set(e.name, e)
    }),
    e.forEach(function (e) {
      n.has(e.name) || o(e)
    }),
    r
  )
}
var de = { placement: 'bottom', modifiers: [], strategy: 'absolute' }
function le() {
  for (var e = arguments.length, t = new Array(e), n = 0; n < e; n++) t[n] = arguments[n]
  return !t.some(function (e) {
    return !(e && 'function' == typeof e.getBoundingClientRect)
  })
}
function me(e) {
  void 0 === e && (e = {})
  var t = e,
    n = t.defaultModifiers,
    r = void 0 === n ? [] : n,
    o = t.defaultOptions,
    i = void 0 === o ? de : o
  return function (e, t, n) {
    void 0 === n && (n = i)
    var o,
      a,
      s = {
        placement: 'bottom',
        orderedModifiers: [],
        options: Object.assign({}, de, i),
        modifiersData: {},
        elements: { reference: e, popper: t },
        attributes: {},
        styles: {},
      },
      c = [],
      p = !1,
      u = {
        state: s,
        setOptions: function (n) {
          var o = 'function' == typeof n ? n(s.options) : n
          ;(f(),
            (s.options = Object.assign({}, i, s.options, o)),
            (s.scrollParents = { reference: v(e) ? K(e) : e.contextElement ? K(e.contextElement) : [], popper: K(t) }))
          var a,
            p,
            d = (function (e) {
              var t = fe(e)
              return l.reduce(function (e, n) {
                return e.concat(
                  t.filter(function (e) {
                    return e.phase === n
                  })
                )
              }, [])
            })(
              ((a = [].concat(r, s.options.modifiers)),
              (p = a.reduce(function (e, t) {
                var n = e[t.name]
                return (
                  (e[t.name] = n
                    ? Object.assign({}, n, t, {
                        options: Object.assign({}, n.options, t.options),
                        data: Object.assign({}, n.data, t.data),
                      })
                    : t),
                  e
                )
              }, {})),
              Object.keys(p).map(function (e) {
                return p[e]
              }))
            )
          return (
            (s.orderedModifiers = d.filter(function (e) {
              return e.enabled
            })),
            s.orderedModifiers.forEach(function (e) {
              var t = e.name,
                n = e.options,
                r = void 0 === n ? {} : n,
                o = e.effect
              if ('function' == typeof o) {
                var i = o({ state: s, name: t, instance: u, options: r }),
                  a = function () {}
                c.push(i || a)
              }
            }),
            u.update()
          )
        },
        forceUpdate: function () {
          if (!p) {
            var e = s.elements,
              t = e.reference,
              n = e.popper
            if (le(t, n)) {
              ;((s.rects = { reference: ue(t, H(n), 'fixed' === s.options.strategy), popper: L(n) }),
                (s.reset = !1),
                (s.placement = s.options.placement),
                s.orderedModifiers.forEach(function (e) {
                  return (s.modifiersData[e.name] = Object.assign({}, e.data))
                }))
              for (var r = 0; r < s.orderedModifiers.length; r++)
                if (!0 !== s.reset) {
                  var o = s.orderedModifiers[r],
                    i = o.fn,
                    a = o.options,
                    c = void 0 === a ? {} : a,
                    f = o.name
                  'function' == typeof i && (s = i({ state: s, options: c, name: f, instance: u }) || s)
                } else ((s.reset = !1), (r = -1))
            }
          }
        },
        update:
          ((o = function () {
            return new Promise(function (e) {
              ;(u.forceUpdate(), e(s))
            })
          }),
          function () {
            return (
              a ||
                (a = new Promise(function (e) {
                  Promise.resolve().then(function () {
                    ;((a = void 0), e(o()))
                  })
                })),
              a
            )
          }),
        destroy: function () {
          ;(f(), (p = !0))
        },
      }
    if (!le(e, t)) return u
    function f() {
      ;(c.forEach(function (e) {
        return e()
      }),
        (c = []))
    }
    return (
      u.setOptions(n).then(function (e) {
        !p && n.onFirstUpdate && n.onFirstUpdate(e)
      }),
      u
    )
  }
}
var he = me({
    defaultModifiers: [
      {
        name: 'eventListeners',
        enabled: !0,
        phase: 'write',
        fn: function () {},
        effect: function (e) {
          var t = e.state,
            n = e.instance,
            r = e.options,
            o = r.scroll,
            i = void 0 === o || o,
            a = r.resize,
            s = void 0 === a || a,
            c = h(t.elements.popper),
            p = [].concat(t.scrollParents.reference, t.scrollParents.popper)
          return (
            i &&
              p.forEach(function (e) {
                e.addEventListener('scroll', n.update, U)
              }),
            s && c.addEventListener('resize', n.update, U),
            function () {
              ;(i &&
                p.forEach(function (e) {
                  e.removeEventListener('scroll', n.update, U)
                }),
                s && c.removeEventListener('resize', n.update, U))
            }
          )
        },
        data: {},
      },
      {
        name: 'popperOffsets',
        enabled: !0,
        phase: 'read',
        fn: function (e) {
          var t = e.state,
            n = e.name
          t.modifiersData[n] = ne({ reference: t.rects.reference, element: t.rects.popper, placement: t.placement })
        },
        data: {},
      },
      {
        name: 'computeStyles',
        enabled: !0,
        phase: 'beforeWrite',
        fn: function (e) {
          var t = e.state,
            n = e.options,
            r = n.gpuAcceleration,
            o = void 0 === r || r,
            i = n.adaptive,
            a = void 0 === i || i,
            s = n.roundOffsets,
            c = void 0 === s || s,
            p = {
              placement: x(t.placement),
              variation: I(t.placement),
              popper: t.elements.popper,
              popperRect: t.rects.popper,
              gpuAcceleration: o,
              isFixed: 'fixed' === t.options.strategy,
            }
          ;(null != t.modifiersData.popperOffsets &&
            (t.styles.popper = Object.assign(
              {},
              t.styles.popper,
              _(
                Object.assign({}, p, {
                  offsets: t.modifiersData.popperOffsets,
                  position: t.options.strategy,
                  adaptive: a,
                  roundOffsets: c,
                })
              )
            )),
            null != t.modifiersData.arrow &&
              (t.styles.arrow = Object.assign(
                {},
                t.styles.arrow,
                _(
                  Object.assign({}, p, {
                    offsets: t.modifiersData.arrow,
                    position: 'absolute',
                    adaptive: !1,
                    roundOffsets: c,
                  })
                )
              )),
            (t.attributes.popper = Object.assign({}, t.attributes.popper, { 'data-popper-placement': t.placement })))
        },
        data: {},
      },
      y,
      ce,
      ie,
      pe,
      B,
      {
        name: 'hide',
        enabled: !0,
        phase: 'main',
        requiresIfExists: ['preventOverflow'],
        fn: function (e) {
          var t = e.state,
            n = e.name,
            r = t.rects.reference,
            o = t.rects.popper,
            i = t.modifiersData.preventOverflow,
            a = re(t, { elementContext: 'reference' }),
            s = re(t, { altBoundary: !0 }),
            c = ae(a, r),
            p = ae(s, o, i),
            u = se(c),
            f = se(p)
          ;((t.modifiersData[n] = {
            referenceClippingOffsets: c,
            popperEscapeOffsets: p,
            isReferenceHidden: u,
            hasPopperEscaped: f,
          }),
            (t.attributes.popper = Object.assign({}, t.attributes.popper, {
              'data-popper-reference-hidden': u,
              'data-popper-escaped': f,
            })))
        },
      },
    ],
  }),
  ve = 'tippy-content',
  be = 'tippy-arrow',
  ge = 'tippy-svg-arrow',
  ye = { passive: !0, capture: !0 },
  xe = function () {
    return document.body
  }
function we(e, t, n) {
  if (Array.isArray(e)) {
    var r = e[t]
    return null == r ? (Array.isArray(n) ? n[t] : n) : r
  }
  return e
}
function Oe(e, t) {
  var n = {}.toString.call(e)
  return 0 === n.indexOf('[object') && n.indexOf(t + ']') > -1
}
function Ee(e, t) {
  return 'function' == typeof e ? e.apply(void 0, t) : e
}
function Ae(e, t) {
  return 0 === t
    ? e
    : function (r) {
        ;(clearTimeout(n),
          (n = setTimeout(function () {
            e(r)
          }, t)))
      }
  var n
}
function Te(e) {
  return [].concat(e)
}
function je(e, t) {
  ;-1 === e.indexOf(t) && e.push(t)
}
function Le(e) {
  return [].slice.call(e)
}
function De(e) {
  return Object.keys(e).reduce(function (t, n) {
    return (void 0 !== e[n] && (t[n] = e[n]), t)
  }, {})
}
function Ce() {
  return document.createElement('div')
}
function ke(e) {
  return ['Element', 'Fragment'].some(function (t) {
    return Oe(e, t)
  })
}
function Se(e) {
  return ke(e)
    ? [e]
    : (function (e) {
          return Oe(e, 'NodeList')
        })(e)
      ? Le(e)
      : Array.isArray(e)
        ? e
        : Le(document.querySelectorAll(e))
}
function Ve(e, t) {
  e.forEach(function (e) {
    e && (e.style.transitionDuration = t + 'ms')
  })
}
function Me(e, t) {
  e.forEach(function (e) {
    e && e.setAttribute('data-state', t)
  })
}
function He(e, t, n) {
  var r = t + 'EventListener'
  ;['transitionend', 'webkitTransitionEnd'].forEach(function (t) {
    e[r](t, n)
  })
}
function We(e, t) {
  for (var n = t; n; ) {
    var r
    if (e.contains(n)) return !0
    n = null == n.getRootNode || null == (r = n.getRootNode()) ? void 0 : r.host
  }
  return !1
}
var Ne = { isTouch: !1 },
  Pe = 0
function Re() {
  Ne.isTouch || ((Ne.isTouch = !0), window.performance && document.addEventListener('mousemove', Be))
}
function Be() {
  var e = performance.now()
  ;(e - Pe < 20 && ((Ne.isTouch = !1), document.removeEventListener('mousemove', Be)), (Pe = e))
}
function Ie() {
  var e,
    t = document.activeElement
  if ((e = t) && e._tippy && e._tippy.reference === e) {
    var n = t._tippy
    t.blur && !n.state.isVisible && t.blur()
  }
}
var qe = !!('undefined' != typeof window && 'undefined' != typeof document) && !!window.msCrypto,
  _e = Object.assign(
    {
      appendTo: xe,
      aria: { content: 'auto', expanded: 'auto' },
      delay: 0,
      duration: [300, 250],
      getReferenceClientRect: null,
      hideOnClick: !0,
      ignoreAttributes: !1,
      interactive: !1,
      interactiveBorder: 2,
      interactiveDebounce: 0,
      moveTransition: '',
      offset: [0, 10],
      onAfterUpdate: function () {},
      onBeforeUpdate: function () {},
      onCreate: function () {},
      onDestroy: function () {},
      onHidden: function () {},
      onHide: function () {},
      onMount: function () {},
      onShow: function () {},
      onShown: function () {},
      onTrigger: function () {},
      onUntrigger: function () {},
      onClickOutside: function () {},
      placement: 'top',
      plugins: [],
      popperOptions: {},
      render: null,
      showOnCreate: !1,
      touch: !0,
      trigger: 'mouseenter focus',
      triggerTarget: null,
    },
    { animateFill: !1, followCursor: !1, inlinePositioning: !1, sticky: !1 },
    {
      allowHTML: !1,
      animation: 'fade',
      arrow: !0,
      content: '',
      inertia: !1,
      maxWidth: 350,
      role: 'tooltip',
      theme: '',
      zIndex: 9999,
    }
  ),
  Ue = Object.keys(_e)
function Fe(e) {
  var t = (e.plugins || []).reduce(function (t, n) {
    var r,
      o = n.name,
      i = n.defaultValue
    o && (t[o] = void 0 !== e[o] ? e[o] : null != (r = _e[o]) ? r : i)
    return t
  }, {})
  return Object.assign({}, e, t)
}
function $e(e, t) {
  var n = Object.assign(
    {},
    t,
    { content: Ee(t.content, [e]) },
    t.ignoreAttributes
      ? {}
      : (function (e, t) {
          return (t ? Object.keys(Fe(Object.assign({}, _e, { plugins: t }))) : Ue).reduce(function (t, n) {
            var r = (e.getAttribute('data-tippy-' + n) || '').trim()
            if (!r) return t
            if ('content' === n) t[n] = r
            else
              try {
                t[n] = JSON.parse(r)
              } catch (e) {
                t[n] = r
              }
            return t
          }, {})
        })(e, t.plugins)
  )
  return (
    (n.aria = Object.assign({}, _e.aria, n.aria)),
    (n.aria = {
      expanded: 'auto' === n.aria.expanded ? t.interactive : n.aria.expanded,
      content: 'auto' === n.aria.content ? (t.interactive ? null : 'describedby') : n.aria.content,
    }),
    n
  )
}
function ze(e, t) {
  e.innerHTML = t
}
function Xe(e) {
  var t = Ce()
  return (!0 === e ? (t.className = be) : ((t.className = ge), ke(e) ? t.appendChild(e) : ze(t, e)), t)
}
function Ye(e, t) {
  ke(t.content)
    ? (ze(e, ''), e.appendChild(t.content))
    : 'function' != typeof t.content && (t.allowHTML ? ze(e, t.content) : (e.textContent = t.content))
}
function Je(e) {
  var t = e.firstElementChild,
    n = Le(t.children)
  return {
    box: t,
    content: n.find(function (e) {
      return e.classList.contains(ve)
    }),
    arrow: n.find(function (e) {
      return e.classList.contains(be) || e.classList.contains(ge)
    }),
    backdrop: n.find(function (e) {
      return e.classList.contains('tippy-backdrop')
    }),
  }
}
function Ze(e) {
  var t = Ce(),
    n = Ce()
  ;((n.className = 'tippy-box'), n.setAttribute('data-state', 'hidden'), n.setAttribute('tabindex', '-1'))
  var r = Ce()
  function o(n, r) {
    var o = Je(t),
      i = o.box,
      a = o.content,
      s = o.arrow
    ;(r.theme ? i.setAttribute('data-theme', r.theme) : i.removeAttribute('data-theme'),
      'string' == typeof r.animation
        ? i.setAttribute('data-animation', r.animation)
        : i.removeAttribute('data-animation'),
      r.inertia ? i.setAttribute('data-inertia', '') : i.removeAttribute('data-inertia'),
      (i.style.maxWidth = 'number' == typeof r.maxWidth ? r.maxWidth + 'px' : r.maxWidth),
      r.role ? i.setAttribute('role', r.role) : i.removeAttribute('role'),
      (n.content === r.content && n.allowHTML === r.allowHTML) || Ye(a, e.props),
      r.arrow
        ? s
          ? n.arrow !== r.arrow && (i.removeChild(s), i.appendChild(Xe(r.arrow)))
          : i.appendChild(Xe(r.arrow))
        : s && i.removeChild(s))
  }
  return (
    (r.className = ve),
    r.setAttribute('data-state', 'hidden'),
    Ye(r, e.props),
    t.appendChild(n),
    n.appendChild(r),
    o(e.props, e.props),
    { popper: t, onUpdate: o }
  )
}
Ze.$$tippy = !0
var Ge = 1,
  Ke = [],
  Qe = []
function et(e, t) {
  var n,
    r,
    o,
    i,
    a,
    s,
    c,
    p,
    u = $e(e, Object.assign({}, _e, Fe(De(t)))),
    f = !1,
    d = !1,
    l = !1,
    m = !1,
    h = [],
    v = Ae(X, u.interactiveDebounce),
    b = Ge++,
    g = (p = u.plugins).filter(function (e, t) {
      return p.indexOf(e) === t
    }),
    y = {
      id: b,
      reference: e,
      popper: Ce(),
      popperInstance: null,
      props: u,
      state: { isEnabled: !0, isVisible: !1, isDestroyed: !1, isMounted: !1, isShown: !1 },
      plugins: g,
      clearDelayTimeouts: function () {
        ;(clearTimeout(n), clearTimeout(r), cancelAnimationFrame(o))
      },
      setProps: function (t) {
        if (y.state.isDestroyed) return
        ;(M('onBeforeUpdate', [y, t]), $())
        var n = y.props,
          r = $e(e, Object.assign({}, n, De(t), { ignoreAttributes: !0 }))
        ;((y.props = r),
          F(),
          n.interactiveDebounce !== r.interactiveDebounce && (N(), (v = Ae(X, r.interactiveDebounce))))
        n.triggerTarget && !r.triggerTarget
          ? Te(n.triggerTarget).forEach(function (e) {
              e.removeAttribute('aria-expanded')
            })
          : r.triggerTarget && e.removeAttribute('aria-expanded')
        ;(W(), V(), O && O(n, r))
        y.popperInstance &&
          (G(),
          Q().forEach(function (e) {
            requestAnimationFrame(e._tippy.popperInstance.forceUpdate)
          }))
        M('onAfterUpdate', [y, t])
      },
      setContent: function (e) {
        y.setProps({ content: e })
      },
      show: function () {
        var e = y.state.isVisible,
          t = y.state.isDestroyed,
          n = !y.state.isEnabled,
          r = Ne.isTouch && !y.props.touch,
          o = we(y.props.duration, 0, _e.duration)
        if (e || t || n || r) return
        if (D().hasAttribute('disabled')) return
        if ((M('onShow', [y], !1), !1 === y.props.onShow(y))) return
        ;((y.state.isVisible = !0), L() && (w.style.visibility = 'visible'))
        ;(V(), I(), y.state.isMounted || (w.style.transition = 'none'))
        if (L()) {
          var i = k()
          Ve([i.box, i.content], 0)
        }
        ;((s = function () {
          var e
          if (y.state.isVisible && !m) {
            if (((m = !0), w.offsetHeight, (w.style.transition = y.props.moveTransition), L() && y.props.animation)) {
              var t = k(),
                n = t.box,
                r = t.content
              ;(Ve([n, r], o), Me([n, r], 'visible'))
            }
            ;(H(),
              W(),
              je(Qe, y),
              null == (e = y.popperInstance) || e.forceUpdate(),
              M('onMount', [y]),
              y.props.animation &&
                L() &&
                (function (e, t) {
                  _(e, t)
                })(o, function () {
                  ;((y.state.isShown = !0), M('onShown', [y]))
                }))
          }
        }),
          (function () {
            var e,
              t = y.props.appendTo,
              n = D()
            e = (y.props.interactive && t === xe) || 'parent' === t ? n.parentNode : Ee(t, [n])
            e.contains(w) || e.appendChild(w)
            ;((y.state.isMounted = !0), G())
          })())
      },
      hide: function () {
        var e = !y.state.isVisible,
          t = y.state.isDestroyed,
          n = !y.state.isEnabled,
          r = we(y.props.duration, 1, _e.duration)
        if (e || t || n) return
        if ((M('onHide', [y], !1), !1 === y.props.onHide(y))) return
        ;((y.state.isVisible = !1), (y.state.isShown = !1), (m = !1), (f = !1), L() && (w.style.visibility = 'hidden'))
        if ((N(), q(), V(!0), L())) {
          var o = k(),
            i = o.box,
            a = o.content
          y.props.animation && (Ve([i, a], r), Me([i, a], 'hidden'))
        }
        ;(H(),
          W(),
          y.props.animation
            ? L() &&
              (function (e, t) {
                _(e, function () {
                  !y.state.isVisible && w.parentNode && w.parentNode.contains(w) && t()
                })
              })(r, y.unmount)
            : y.unmount())
      },
      hideWithInteractivity: function (e) {
        ;(C().addEventListener('mousemove', v), je(Ke, v), v(e))
      },
      enable: function () {
        y.state.isEnabled = !0
      },
      disable: function () {
        ;(y.hide(), (y.state.isEnabled = !1))
      },
      unmount: function () {
        y.state.isVisible && y.hide()
        if (!y.state.isMounted) return
        ;(K(),
          Q().forEach(function (e) {
            e._tippy.unmount()
          }),
          w.parentNode && w.parentNode.removeChild(w))
        ;((Qe = Qe.filter(function (e) {
          return e !== y
        })),
          (y.state.isMounted = !1),
          M('onHidden', [y]))
      },
      destroy: function () {
        if (y.state.isDestroyed) return
        ;(y.clearDelayTimeouts(), y.unmount(), $(), delete e._tippy, (y.state.isDestroyed = !0), M('onDestroy', [y]))
      },
    }
  if (!u.render) return y
  var x = u.render(y),
    w = x.popper,
    O = x.onUpdate
  ;(w.setAttribute('data-tippy-root', ''), (w.id = 'tippy-' + y.id), (y.popper = w), (e._tippy = y), (w._tippy = y))
  var E = g.map(function (e) {
      return e.fn(y)
    }),
    A = e.hasAttribute('aria-expanded')
  return (
    F(),
    W(),
    V(),
    M('onCreate', [y]),
    u.showOnCreate && ee(),
    w.addEventListener('mouseenter', function () {
      y.props.interactive && y.state.isVisible && y.clearDelayTimeouts()
    }),
    w.addEventListener('mouseleave', function () {
      y.props.interactive && y.props.trigger.indexOf('mouseenter') >= 0 && C().addEventListener('mousemove', v)
    }),
    y
  )
  function T() {
    var e = y.props.touch
    return Array.isArray(e) ? e : [e, 0]
  }
  function j() {
    return 'hold' === T()[0]
  }
  function L() {
    var e
    return !(null == (e = y.props.render) || !e.$$tippy)
  }
  function D() {
    return c || e
  }
  function C() {
    var e,
      t,
      n = D().parentNode
    return n
      ? null != (t = Te(n)[0]) && null != (e = t.ownerDocument) && e.body
        ? t.ownerDocument
        : document
      : document
  }
  function k() {
    return Je(w)
  }
  function S(e) {
    return (y.state.isMounted && !y.state.isVisible) || Ne.isTouch || (i && 'focus' === i.type)
      ? 0
      : we(y.props.delay, e ? 0 : 1, _e.delay)
  }
  function V(e) {
    ;(void 0 === e && (e = !1),
      (w.style.pointerEvents = y.props.interactive && !e ? '' : 'none'),
      (w.style.zIndex = '' + y.props.zIndex))
  }
  function M(e, t, n) {
    var r
    ;(void 0 === n && (n = !0),
    E.forEach(function (n) {
      n[e] && n[e].apply(n, t)
    }),
    n) && (r = y.props)[e].apply(r, t)
  }
  function H() {
    var t = y.props.aria
    if (t.content) {
      var n = 'aria-' + t.content,
        r = w.id
      Te(y.props.triggerTarget || e).forEach(function (e) {
        var t = e.getAttribute(n)
        if (y.state.isVisible) e.setAttribute(n, t ? t + ' ' + r : r)
        else {
          var o = t && t.replace(r, '').trim()
          o ? e.setAttribute(n, o) : e.removeAttribute(n)
        }
      })
    }
  }
  function W() {
    !A &&
      y.props.aria.expanded &&
      Te(y.props.triggerTarget || e).forEach(function (e) {
        y.props.interactive
          ? e.setAttribute('aria-expanded', y.state.isVisible && e === D() ? 'true' : 'false')
          : e.removeAttribute('aria-expanded')
      })
  }
  function N() {
    ;(C().removeEventListener('mousemove', v),
      (Ke = Ke.filter(function (e) {
        return e !== v
      })))
  }
  function P(t) {
    if (!Ne.isTouch || (!l && 'mousedown' !== t.type)) {
      var n = (t.composedPath && t.composedPath()[0]) || t.target
      if (!y.props.interactive || !We(w, n)) {
        if (
          Te(y.props.triggerTarget || e).some(function (e) {
            return We(e, n)
          })
        ) {
          if (Ne.isTouch) return
          if (y.state.isVisible && y.props.trigger.indexOf('click') >= 0) return
        } else M('onClickOutside', [y, t])
        !0 === y.props.hideOnClick &&
          (y.clearDelayTimeouts(),
          y.hide(),
          (d = !0),
          setTimeout(function () {
            d = !1
          }),
          y.state.isMounted || q())
      }
    }
  }
  function R() {
    l = !0
  }
  function B() {
    l = !1
  }
  function I() {
    var e = C()
    ;(e.addEventListener('mousedown', P, !0),
      e.addEventListener('touchend', P, ye),
      e.addEventListener('touchstart', B, ye),
      e.addEventListener('touchmove', R, ye))
  }
  function q() {
    var e = C()
    ;(e.removeEventListener('mousedown', P, !0),
      e.removeEventListener('touchend', P, ye),
      e.removeEventListener('touchstart', B, ye),
      e.removeEventListener('touchmove', R, ye))
  }
  function _(e, t) {
    var n = k().box
    function r(e) {
      e.target === n && (He(n, 'remove', r), t())
    }
    if (0 === e) return t()
    ;(He(n, 'remove', a), He(n, 'add', r), (a = r))
  }
  function U(t, n, r) {
    ;(void 0 === r && (r = !1),
      Te(y.props.triggerTarget || e).forEach(function (e) {
        ;(e.addEventListener(t, n, r), h.push({ node: e, eventType: t, handler: n, options: r }))
      }))
  }
  function F() {
    var e
    ;(j() && (U('touchstart', z, { passive: !0 }), U('touchend', Y, { passive: !0 })),
      ((e = y.props.trigger), e.split(/\s+/).filter(Boolean)).forEach(function (e) {
        if ('manual' !== e)
          switch ((U(e, z), e)) {
            case 'mouseenter':
              U('mouseleave', Y)
              break
            case 'focus':
              U(qe ? 'focusout' : 'blur', J)
              break
            case 'focusin':
              U('focusout', J)
          }
      }))
  }
  function $() {
    ;(h.forEach(function (e) {
      var t = e.node,
        n = e.eventType,
        r = e.handler,
        o = e.options
      t.removeEventListener(n, r, o)
    }),
      (h = []))
  }
  function z(e) {
    var t,
      n = !1
    if (y.state.isEnabled && !Z(e) && !d) {
      var r = 'focus' === (null == (t = i) ? void 0 : t.type)
      ;((i = e),
        (c = e.currentTarget),
        W(),
        !y.state.isVisible &&
          Oe(e, 'MouseEvent') &&
          Ke.forEach(function (t) {
            return t(e)
          }),
        'click' === e.type &&
        (y.props.trigger.indexOf('mouseenter') < 0 || f) &&
        !1 !== y.props.hideOnClick &&
        y.state.isVisible
          ? (n = !0)
          : ee(e),
        'click' === e.type && (f = !n),
        n && !r && te(e))
    }
  }
  function X(e) {
    var t = e.target,
      n = D().contains(t) || w.contains(t)
    if ('mousemove' !== e.type || !n) {
      var r = Q()
        .concat(w)
        .map(function (e) {
          var t,
            n = null == (t = e._tippy.popperInstance) ? void 0 : t.state
          return n ? { popperRect: e.getBoundingClientRect(), popperState: n, props: u } : null
        })
        .filter(Boolean)
      ;(function (e, t) {
        var n = t.clientX,
          r = t.clientY
        return e.every(function (e) {
          var t = e.popperRect,
            o = e.popperState,
            i = e.props.interactiveBorder,
            a = o.placement.split('-')[0],
            s = o.modifiersData.offset
          if (!s) return !0
          var c = 'bottom' === a ? s.top.y : 0,
            p = 'top' === a ? s.bottom.y : 0,
            u = 'right' === a ? s.left.x : 0,
            f = 'left' === a ? s.right.x : 0,
            d = t.top - r + c > i,
            l = r - t.bottom - p > i,
            m = t.left - n + u > i,
            h = n - t.right - f > i
          return d || l || m || h
        })
      })(r, e) && (N(), te(e))
    }
  }
  function Y(e) {
    Z(e) || (y.props.trigger.indexOf('click') >= 0 && f) || (y.props.interactive ? y.hideWithInteractivity(e) : te(e))
  }
  function J(e) {
    ;(y.props.trigger.indexOf('focusin') < 0 && e.target !== D()) ||
      (y.props.interactive && e.relatedTarget && w.contains(e.relatedTarget)) ||
      te(e)
  }
  function Z(e) {
    return !!Ne.isTouch && j() !== e.type.indexOf('touch') >= 0
  }
  function G() {
    K()
    var t = y.props,
      n = t.popperOptions,
      r = t.placement,
      o = t.offset,
      i = t.getReferenceClientRect,
      a = t.moveTransition,
      c = L() ? Je(w).arrow : null,
      p = i ? { getBoundingClientRect: i, contextElement: i.contextElement || D() } : e,
      u = {
        name: '$$tippy',
        enabled: !0,
        phase: 'beforeWrite',
        requires: ['computeStyles'],
        fn: function (e) {
          var t = e.state
          if (L()) {
            var n = k().box
            ;(['placement', 'reference-hidden', 'escaped'].forEach(function (e) {
              'placement' === e
                ? n.setAttribute('data-placement', t.placement)
                : t.attributes.popper['data-popper-' + e]
                  ? n.setAttribute('data-' + e, '')
                  : n.removeAttribute('data-' + e)
            }),
              (t.attributes.popper = {}))
          }
        },
      },
      f = [
        { name: 'offset', options: { offset: o } },
        { name: 'preventOverflow', options: { padding: { top: 2, bottom: 2, left: 5, right: 5 } } },
        { name: 'flip', options: { padding: 5 } },
        { name: 'computeStyles', options: { adaptive: !a } },
        u,
      ]
    ;(L() && c && f.push({ name: 'arrow', options: { element: c, padding: 3 } }),
      f.push.apply(f, (null == n ? void 0 : n.modifiers) || []),
      (y.popperInstance = he(p, w, Object.assign({}, n, { placement: r, onFirstUpdate: s, modifiers: f }))))
  }
  function K() {
    y.popperInstance && (y.popperInstance.destroy(), (y.popperInstance = null))
  }
  function Q() {
    return Le(w.querySelectorAll('[data-tippy-root]'))
  }
  function ee(e) {
    ;(y.clearDelayTimeouts(), e && M('onTrigger', [y, e]), I())
    var t = S(!0),
      r = T(),
      o = r[0],
      i = r[1]
    ;(Ne.isTouch && 'hold' === o && i && (t = i),
      t
        ? (n = setTimeout(function () {
            y.show()
          }, t))
        : y.show())
  }
  function te(e) {
    if ((y.clearDelayTimeouts(), M('onUntrigger', [y, e]), y.state.isVisible)) {
      if (
        !(
          y.props.trigger.indexOf('mouseenter') >= 0 &&
          y.props.trigger.indexOf('click') >= 0 &&
          ['mouseleave', 'mousemove'].indexOf(e.type) >= 0 &&
          f
        )
      ) {
        var t = S(!1)
        t
          ? (r = setTimeout(function () {
              y.state.isVisible && y.hide()
            }, t))
          : (o = requestAnimationFrame(function () {
              y.hide()
            }))
      }
    } else q()
  }
}
function tt(e, t) {
  void 0 === t && (t = {})
  var n = _e.plugins.concat(t.plugins || [])
  ;(document.addEventListener('touchstart', Re, ye), window.addEventListener('blur', Ie))
  var r = Object.assign({}, t, { plugins: n }),
    o = Se(e).reduce(function (e, t) {
      var n = t && et(t, r)
      return (n && e.push(n), e)
    }, [])
  return ke(e) ? o[0] : o
}
;((tt.defaultProps = _e),
  (tt.setDefaultProps = function (e) {
    Object.keys(e).forEach(function (t) {
      _e[t] = e[t]
    })
  }),
  (tt.currentInput = Ne),
  Object.assign({}, y, {
    effect: function (e) {
      var t = e.state,
        n = {
          popper: { position: t.options.strategy, left: '0', top: '0', margin: '0' },
          arrow: { position: 'absolute' },
          reference: {},
        }
      ;(Object.assign(t.elements.popper.style, n.popper),
        (t.styles = n),
        t.elements.arrow && Object.assign(t.elements.arrow.style, n.arrow))
    },
  }),
  tt.setDefaultProps({ render: Ze }))
function nt(e) {
  if (!(e && e instanceof HTMLElement)) return
  if ('true' != (e.dataset.toggle || 'false')) return
  const t = document.querySelector('.main-wrapper')
  if (!t) return
  const n = e.querySelectorAll('.w-dyn-item')
  if (!n.length) return
  const r = {}
  n.forEach((e) => {
    const t = (e.dataset.name || '').toLowerCase().trim(),
      n = e.querySelector('p')
    if (!t || !n) return
    const o = `/glossaries/${e.dataset.url || ''}`.trim()
    r[t] = { definition: n.textContent, url: o }
  })
  const o = Object.keys(r)
    .map((e) => e.trim())
    .sort((e, t) => t.length - e.length)
  if (!o.length) return
  const i = o.map((e) => e.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')),
    a = new RegExp(`\\b(?:${i.join('|')})\\b`, 'gi'),
    s = new RegExp(`\\b(?:${i.join('|')})\\b`, 'i'),
    c = new Set(),
    p = [],
    u = t.querySelectorAll('.main-wrapper p'),
    f = []
  ;(u.forEach((e) => {
    if (e.closest('a,button,.no-tooltip')) return
    const t = document.createTreeWalker(e, NodeFilter.SHOW_TEXT)
    for (; t.nextNode(); ) {
      const e = t.currentNode
      e.nodeValue && e.nodeValue.trim() && (e.parentElement.closest('a,button,[data-tooltip]') || f.push(e))
    }
  }),
    f.forEach((e) => {
      const t = e.nodeValue
      if (!s.test(t)) return
      const n = document.createDocumentFragment()
      let o,
        i = 0,
        u = !1
      for (a.lastIndex = 0; (o = a.exec(t)); ) {
        const e = o[0].toLowerCase()
        if (c.has(e) || !r[e]) continue
        ;(c.add(e), p.push(e), o.index > i && n.appendChild(document.createTextNode(t.slice(i, o.index))))
        const a = document.createElement('span')
        ;(a.setAttribute('data-tooltip', ''),
          (a.dataset.definition = r[e].definition),
          (a.dataset.url = r[e].url),
          (a.textContent = o[0]),
          n.appendChild(a),
          (i = o.index + o[0].length),
          (u = !0))
      }
      u && (i < t.length && n.appendChild(document.createTextNode(t.slice(i))), e.parentNode.replaceChild(n, e))
    }),
    p.length)
  function d(e) {
    const t = document.createElement('div'),
      n = document.createElement('span')
    ;((n.style.fontWeight = '400'), (n.textContent = e || ''), t.appendChild(n))
    const r = document.createElement('a')
    ;((r.className = 'tooltip_link'), (r.href = '/glossary'), (r.textContent = 'View full glossary '))
    const o = 'http://www.w3.org/2000/svg',
      i = document.createElementNS(o, 'svg')
    ;(i.setAttribute('width', '100%'),
      i.setAttribute('height', '100%'),
      i.setAttribute('viewBox', '0 0 24 24'),
      i.setAttribute('fill', 'none'),
      i.setAttribute('aria-hidden', 'true'),
      i.setAttribute('focusable', 'false'))
    const a = document.createElementNS(o, 'path')
    return (
      a.setAttribute(
        'd',
        'M16.0037 9.41421L7.39712 18.0208L5.98291 16.6066L14.5895 8H7.00373V6H18.0037V17H16.0037V9.41421Z'
      ),
      a.setAttribute('fill', 'currentColor'),
      i.appendChild(a),
      r.appendChild(i),
      n.appendChild(r),
      t
    )
  }
  t.querySelectorAll('[data-tooltip]').forEach((e) => {
    e._tippy ||
      (e.hasAttribute('tabindex') || e.setAttribute('tabindex', '0'),
      tt(e, {
        content: d(e.dataset.definition),
        interactive: !0,
        placement: 'auto',
        theme: 'glossary',
        delay: [0, 0],
        trigger: 'mouseenter focus',
        aria: { content: 'describedby', expanded: !1 },
      }),
      e.addEventListener('keydown', (t) => {
        'Escape' === t.key && e._tippy && e._tippy.hide()
      }))
  })
}
e(
  '.tippy-box[data-animation=fade][data-state=hidden]{opacity:0}[data-tippy-root]{max-width:calc(100vw - 10px)}.tippy-box{background-color:#333;border-radius:4px;color:#fff;font-size:14px;line-height:1.4;outline:0;position:relative;transition-property:transform,visibility,opacity;white-space:normal}.tippy-box[data-placement^=top]>.tippy-arrow{bottom:0}.tippy-box[data-placement^=top]>.tippy-arrow:before{border-top-color:initial;border-width:8px 8px 0;bottom:-7px;left:0;transform-origin:center top}.tippy-box[data-placement^=bottom]>.tippy-arrow{top:0}.tippy-box[data-placement^=bottom]>.tippy-arrow:before{border-bottom-color:initial;border-width:0 8px 8px;left:0;top:-7px;transform-origin:center bottom}.tippy-box[data-placement^=left]>.tippy-arrow{right:0}.tippy-box[data-placement^=left]>.tippy-arrow:before{border-left-color:initial;border-width:8px 0 8px 8px;right:-7px;transform-origin:center left}.tippy-box[data-placement^=right]>.tippy-arrow{left:0}.tippy-box[data-placement^=right]>.tippy-arrow:before{border-right-color:initial;border-width:8px 8px 8px 0;left:-7px;transform-origin:center right}.tippy-box[data-inertia][data-state=visible]{transition-timing-function:cubic-bezier(.54,1.5,.38,1.11)}.tippy-arrow{color:#333;height:16px;width:16px}.tippy-arrow:before{border-color:transparent;border-style:solid;content:"";position:absolute}.tippy-content{padding:5px 9px;position:relative;z-index:1}',
  { insertAt: 'top' }
)
export { nt as default }
