import { s as e, i as t, c as n, M as r, S as a, g as o } from './map-pins-BZvOmDA2.js'
var i = { 'GO2 designated': 'COE', 'NCI designated': 'NCI', COC: 'COC' },
  l = { COE: 'GO2 Center of Excellence', NCI: 'NCI Cancer Center', COC: 'COC Accredited' }
function s(e, t, n, r) {
  var a = ((n - e) * Math.PI) / 180,
    o = ((r - t) * Math.PI) / 180,
    i =
      Math.sin(a / 2) * Math.sin(a / 2) +
      Math.cos((e * Math.PI) / 180) * Math.cos((n * Math.PI) / 180) * Math.sin(o / 2) * Math.sin(o / 2)
  return 3959 * (2 * Math.atan2(Math.sqrt(i), Math.sqrt(1 - i)))
}
var c = null
function d(e) {
  if (!e) return ''
  try {
    var t = String(e).trim()
    !/^[a-z][a-z0-9+.-]*:/i.test(t) && /^[\w-]+(\.[\w-]+)+(\/|$)/.test(t) && (t = 'https://' + t)
    var n = new URL(t, window.location.href)
    return 'http:' === n.protocol || 'https:' === n.protocol ? n.href : ''
  } catch (e) {
    return ''
  }
}
async function u(u) {
  !(function (e) {
    var t = e.querySelector('.map_filters')
    if (t) {
      var n = e.querySelector('.map_right'),
        r = window.matchMedia('(max-width: 991px)')
      ;(a(), r.addEventListener ? r.addEventListener('change', a) : r.addListener && r.addListener(a))
    }
    function a() {
      r.matches
        ? e.firstChild !== t && e.insertBefore(t, e.firstChild)
        : n && n.firstChild !== t && n.insertBefore(t, n.firstChild)
    }
  })(u)
  var p = u.querySelector("[data-centers='list']"),
    m = u.querySelector("[data-centers='map']"),
    g = u.querySelector("[data-custom='centers-zip-field']"),
    f = u.querySelector('[data-centers="categories-select"]'),
    h = u.querySelector('[data-centers="pagination"]'),
    v = document.querySelector('[data-centers="list-item"]').cloneNode(!0)
  p.innerHTML = '<p style="padding:1rem;color:#666;">Loading centers...</p>'
  for (var y = u.querySelectorAll('form'), w = 0; w < y.length; w++)
    (y[w].addEventListener('submit', function (e) {
      e.preventDefault()
    }),
      y[w].removeAttribute('data-wf-page-id'),
      y[w].removeAttribute('data-wf-element-id'),
      y[w].removeAttribute('data-name'),
      y[w].removeAttribute('action'))
  var x = u.querySelectorAll('.w-form-done, .w-form-fail')
  for (w = 0; w < x.length; w++) x[w].remove()
  try {
    ;(e({ key: 'AIzaSyDzjnzJImLe2q2uc8ziZYmQVPrI9TDukww', v: 'weekly' }), await t('maps'), await t('marker'))
  } catch (e) {
    return void (m.innerHTML =
      '<p style="padding:1rem;color:red;">Failed to load Google Maps. Please try again later.</p>')
  }
  var C = new google.maps.Map(m, {
    center: { lat: 37.5, lng: -95.7 },
    zoom: 4,
    mapTypeControl: !1,
    streetViewControl: !1,
    mapId: '883ace1c7764e279269aed54',
  })
  function b(e) {
    return { url: o(e) }
  }
  var E = new google.maps.InfoWindow({ disableAutoPan: !0 }),
    L = document.createElement('style')
  ;((L.textContent =
    '.gm-style-iw { background: none !important; box-shadow: none !important; padding: 0 !important; border-radius: 0 !important; max-width: none !important; }.gm-style-iw-d { overflow: auto !important; padding: 0 !important; max-width: none !important; }.gm-style-iw-tc { display: none !important; }.gm-ui-hover-effect { display: none !important; }'),
    document.head.appendChild(L))
  var S = !1,
    k = null
  ;(C.addListener('click', function () {
    J(!1)
  }),
    document.addEventListener('keydown', function (e) {
      'Escape' === e.key && J(!0)
    }),
    E.addListener('closeclick', function () {
      ;((S = !1), (k = null))
    }),
    E.addListener('domready', function () {
      var e = document.querySelector('.gm-style-iw')
      e &&
        ((e.onmouseover = function () {
          clearTimeout(O)
        }),
        (e.onmouseout = function () {
          S ||
            (O = setTimeout(function () {
              E.close()
            }, 300))
        }))
    }))
  var q = []
  try {
    var M = await fetch('https://go2-worker.nahuel-eba.workers.dev/centers/pins')
    if (!M.ok) throw new Error('Facilities HTTP ' + M.status)
    q = (await M.json()).pins || []
  } catch (e) {
    return void (p.innerHTML = '<p style="padding:1rem;color:red;">Failed to load centers. Please try again later.</p>')
  }
  var T = (function (e) {
      for (var t = [], n = 0; n < e.length; n++) {
        var r = e[n],
          a = parseFloat(r.lat),
          o = parseFloat(r.lng)
        isNaN(a) ||
          isNaN(o) ||
          t.push({
            name: r.name,
            lat: a,
            lng: o,
            address: r.address || '',
            city: r.city || '',
            state: r.state || '',
            zip: r.zip || '',
            phone: r.phone || '',
            website: r.website || '',
            imageUrl: r.image_url || '',
            category: r.category || '',
          })
      }
      return t
    })(q),
    I = [],
    _ = null,
    O = null,
    A = !0,
    N = 1,
    z = [],
    P = null,
    B = null,
    D = 0,
    H = null,
    F = null,
    j = u.querySelector('[data-centers="search-message"]')
  function R(e) {
    ;((z = e), _ && (_.clearMarkers(), (_ = null)))
    for (var t = 0; t < I.length; t++) I[t].map = null
    if (((I = []), B && ((B.map = null), (B = null)), Z(), j))
      if (P && e.length > 0) {
        var o = P.city + ', ' + P.state
        if (D > 0) j.textContent = e.length + ' center' + (1 !== e.length ? 's' : '') + ' near ' + o
        else {
          var i = Math.round(e[0]._distance)
          j.textContent = 'Nearest center: ' + i + ' miles from ' + o
        }
        j.style.display = ''
      } else j.style.display = 'none'
    if (0 !== e.length) {
      var s = new google.maps.LatLngBounds()
      for (t = 0; t < e.length; t++) {
        var c,
          d = e[t],
          u = { lat: d.lat, lng: d.lng }
        c =
          'COE' === d.category
            ? google.maps.CollisionBehavior.REQUIRED_AND_HIDES_OPTIONAL
            : google.maps.CollisionBehavior.OPTIONAL_AND_HIDES_LOWER_PRIORITY
        var p = new google.maps.marker.AdvancedMarkerElement({
          position: u,
          map: null,
          content: n(d.category),
          collisionBehavior: c,
          zIndex: 'COE' === d.category ? 1e3 : 'NCI' === d.category ? 500 : 100,
          title: d.name + ', ' + (l[d.category] || d.category),
          gmpClickable: !0,
        })
        ;(p.element.addEventListener('mouseenter', Q(p, d)),
          p.element.addEventListener('mouseleave', function () {
            S ||
              (O = setTimeout(function () {
                E.close()
              }, 300))
          }),
          p.addEventListener('gmp-click', V(p, d)),
          I.push(p),
          s.extend(u))
      }
      if (
        ((_ = new r({ map: C, markers: I, renderer: { render: K }, algorithm: new a({ radius: 60, minPoints: 3 }) })),
        B && ((B.map = null), (B = null)),
        P)
      ) {
        var m = document.createElement('div')
        ;((m.style.cssText =
          'width:20px;height:20px;background:#4285F4;border:3px solid #fff;border-radius:50%;box-shadow:0 2px 6px rgba(0,0,0,0.3);'),
          (B = new google.maps.marker.AdvancedMarkerElement({
            position: { lat: P.lat, lng: P.lng },
            map: C,
            content: m,
            zIndex: 9999,
            title: 'Your search location',
          })),
          s.extend({ lat: P.lat, lng: P.lng }))
      }
      A
        ? (C.setCenter({ lat: 37.5, lng: -95.7 }), C.setZoom(4), (A = !1))
        : P
          ? (C.fitBounds(s, { padding: 50 }),
            google.maps.event.addListenerOnce(C, 'bounds_changed', function () {
              C.getZoom() > 13 && C.setZoom(13)
            }))
          : I.length > 1
            ? C.fitBounds(s)
            : 1 === I.length && (C.setCenter(I[0].position), C.setZoom(14))
    }
  }
  function Z() {
    if (((p.innerHTML = ''), h && (h.innerHTML = ''), 0 !== z.length)) {
      var e = Math.ceil(z.length / 3)
      ;(N > e && (N = e), N < 1 && (N = 1))
      var t = 3 * (N - 1),
        n = t + 3
      n > z.length && (n = z.length)
      for (var r = t; r < n; r++) {
        var a = z[r],
          o = b(a.category),
          i = v.cloneNode(!0),
          s = i.querySelector('[data-center="icon"]')
        s && ((s.src = o.url), (s.alt = ''))
        var c = i.querySelector('[data-center="image"]')
        c && (d(a.imageUrl) ? ((c.src = d(a.imageUrl)), (c.alt = a.name)) : c.remove())
        var u = i.querySelector('[data-custom="center-name"]')
        u && (u.textContent = a.name)
        var m = i.querySelector('[data-custom="center-type"]')
        m && (m.textContent = l[a.category] || a.category)
        var g = i.querySelector('[data-custom="center-address"]')
        g && (g.textContent = a.address)
        var f = i.querySelector('[data-custom="center-city-state"]')
        f && (f.textContent = [a.city, a.state].filter(Boolean).join(', '))
        var y = i.querySelector('[data-centers="phone"]')
        y &&
          (a.phone
            ? ((y.textContent = a.phone), (y.href = 'tel:' + a.phone.replace(/[^+\d]/g, '')))
            : y.parentElement && y.parentElement.remove())
        var w = i.querySelector('[data-center="website"]')
        w && (d(a.website) ? (w.href = d(a.website)) : w.remove())
        var x = i.querySelector('[data-centers="directions"]')
        ;(x &&
          (x.href =
            'https://www.google.com/maps/dir/?api=1&destination=' + a.lat + ',' + a.lng + '&travelmode=driving'),
          i.addEventListener('click', Y(a)),
          p.appendChild(i))
      }
      e > 1 &&
        h &&
        (function (e, t) {
          e.style.cssText = 'display:flex;justify-content:center;align-items:center;gap:4px;padding:12px 8px;'
          var n = document.createElement('button')
          ;((n.textContent = '‹'),
            (n.disabled = 1 === N),
            (n.style.cssText = G(!1, n.disabled)),
            n.addEventListener('click', function () {
              N > 1 && (N--, Z(), (p.scrollTop = 0))
            }),
            e.appendChild(n))
          for (
            var r = (function (e, t, n) {
                if (t <= n) {
                  for (var r = [], a = 1; a <= t; a++) r.push(a)
                  return r
                }
                var o = [],
                  i = Math.floor(n / 2),
                  l = e - i,
                  s = e + i
                l < 1 && ((s += 1 - l), (l = 1))
                s > t && ((l -= s - t), (s = t))
                l < 1 && (l = 1)
                l > 1 && (o.push(1), l > 2 && o.push('...'))
                for (a = l; a <= s; a++) o.push(a)
                s < t && (s < t - 1 && o.push('...'), o.push(t))
                return o
              })(N, t, 3),
              a = 0;
            a < r.length;
            a++
          ) {
            var o = r[a]
            if ('...' === o) {
              var i = document.createElement('span')
              ;((i.textContent = '...'),
                (i.style.cssText = 'padding:0 4px;color:#666;font-size:14px;user-select:none;'),
                e.appendChild(i))
            } else {
              var l = document.createElement('button')
              l.textContent = o
              var s = o === N
              ;((l.style.cssText = G(s, !1)), l.addEventListener('click', U(o)), e.appendChild(l))
            }
          }
          var c = document.createElement('button')
          ;((c.textContent = '›'),
            (c.disabled = N === t),
            (c.style.cssText = G(!1, c.disabled)),
            c.addEventListener('click', function () {
              N < t && (N++, Z(), (p.scrollTop = 0))
            }),
            e.appendChild(c))
        })(h, e)
    } else p.innerHTML = '<p style="padding:1rem;color:#666;">No centers match your search.</p>'
  }
  function U(e) {
    return function () {
      ;((N = e), Z(), (p.scrollTop = 0))
    }
  }
  function G(e, t) {
    var n =
      'min-width:32px;height:32px;border:1px solid #ddd;border-radius:4px;font-size:14px;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;padding:0 6px;'
    return e
      ? n + 'background:#2c3495;color:#fff;border-color:#2c3495;font-weight:700;'
      : t
        ? n + 'background:#f5f5f5;color:#ccc;cursor:default;'
        : n + 'background:#fff;color:#333;'
  }
  function W(e) {
    var t = v.cloneNode(!0)
    t.style.maxWidth = '18.5rem'
    var n = b(e.category),
      r = t.querySelector('[data-center="icon"]')
    r && ((r.src = n.url), (r.alt = ''))
    var a = t.querySelector('[data-center="image"]')
    a && a.remove()
    var o = t.querySelector('[data-custom="center-name"]')
    o && (o.textContent = e.name)
    var i = t.querySelector('[data-custom="center-type"]')
    i && (i.textContent = l[e.category] || e.category)
    var s = t.querySelector('[data-custom="center-address"]')
    s && (s.textContent = e.address)
    var c = t.querySelector('[data-custom="center-city-state"]')
    c && (c.textContent = [e.city, e.state].filter(Boolean).join(', '))
    var u = t.querySelector('[data-centers="phone"]')
    u &&
      (e.phone
        ? ((u.textContent = e.phone), (u.href = 'tel:' + e.phone.replace(/[^+\d]/g, '')))
        : u.parentElement && u.parentElement.remove())
    var p = t.querySelector('[data-center="website"]')
    p && (d(e.website) ? (p.href = d(e.website)) : p.remove())
    var m = t.querySelector('[data-centers="directions"]')
    return (
      m &&
        (m.href = 'https://www.google.com/maps/dir/?api=1&destination=' + e.lat + ',' + e.lng + '&travelmode=driving'),
      t
    )
  }
  function Y(e) {
    return function () {
      ;(C.setCenter({ lat: e.lat, lng: e.lng }), C.setZoom(14))
      for (var t = 0; t < I.length; t++) {
        var n = I[t].position
        if (n.lat === e.lat && n.lng === e.lng) {
          ;(E.setContent(W(e)), E.open({ map: C, anchor: I[t] }))
          break
        }
      }
    }
  }
  function Q(e, t) {
    return function () {
      ;(clearTimeout(O), S || (E.setContent(W(t)), E.open({ map: C, anchor: e, shouldFocus: !1 })))
    }
  }
  function V(e, t) {
    return function () {
      ;(clearTimeout(O), (S = !0), (k = e), E.setContent(W(t)), E.open({ map: C, anchor: e, shouldFocus: !0 }))
    }
  }
  function J(e) {
    if (S) {
      var t = k
      ;((S = !1), (k = null), E.close(), e && t && t.element && t.element.focus())
    }
  }
  function K(e) {
    var t = e.count,
      n = e.position,
      r = (function (e) {
        var t = String(e).length,
          n = 36
        ;(2 === t && (n = 40), t > 2 && (n = 48))
        var r = n / 2
        return (
          '<svg xmlns="http://www.w3.org/2000/svg" width="' +
          n +
          '" height="' +
          n +
          '" viewBox="0 0 ' +
          n +
          ' ' +
          n +
          '"><circle cx="' +
          r +
          '" cy="' +
          r +
          '" r="' +
          (r - 2) +
          '" fill="#ffffff" stroke="#2c3495" stroke-width="3"/><text x="' +
          r +
          '" y="' +
          r +
          '" text-anchor="middle" dominant-baseline="central" fill="#2c3495" font-family="Arial,Helvetica,sans-serif" font-weight="800" font-size="14">' +
          e +
          '</text></svg>'
        )
      })(t),
      a = document.createElement('div')
    return (
      (a.innerHTML = r),
      (a.style.cursor = 'pointer'),
      new google.maps.marker.AdvancedMarkerElement({ position: n, content: a, zIndex: 1e3 + t })
    )
  }
  ;(j &&
    (function (e, t) {
      var n = document.createElement('div')
      ;(n.setAttribute('role', 'status'),
        n.setAttribute('aria-live', 'polite'),
        (n.style.cssText =
          'position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0'),
        e.appendChild(n))
      var r = ''
      function a() {
        var e = 'none' === t.style.display ? '' : t.textContent.trim()
        e !== r && ((r = e), (n.textContent = e))
      }
      new MutationObserver(a).observe(t, {
        childList: !0,
        characterData: !0,
        subtree: !0,
        attributes: !0,
        attributeFilter: ['style'],
      })
    })(u, j),
    j && (j.style.display = 'none'))
  var $ = 0
  async function X() {
    var e = ++$
    N = 1
    var t = T
    if (f) {
      var n = f.value,
        r = i[n]
      if (r) {
        for (var a = [], o = 0; o < t.length; o++) t[o].category === r && a.push(t[o])
        t = a
      }
    }
    var l = g.value.trim()
    if (l.length >= 3) {
      var d = await (async function (e) {
        return (
          c || (c = new google.maps.Geocoder()),
          new Promise(function (t) {
            c.geocode({ address: e }, function (e, n) {
              if ('OK' === n && e.length > 0) {
                for (
                  var r = e[0], a = r.geometry.location, o = '', i = '', l = 0;
                  l < r.address_components.length;
                  l++
                ) {
                  var s = r.address_components[l]
                  ;(-1 !== s.types.indexOf('locality') && (o = s.long_name),
                    -1 !== s.types.indexOf('administrative_area_level_1') && (i = s.short_name))
                }
                t({ lat: a.lat(), lng: a.lng(), city: o, state: i, placeId: r.place_id })
              } else t(null)
            })
          })
        )
      })(l)
      if (e !== $) return
      if (d) {
        if (((P = { lat: d.lat, lng: d.lng, city: d.city, state: d.state }), d.placeId && F)) {
          var u = d.placeId
          F.style = function (e) {
            return e.feature.placeId === u
              ? { strokeColor: '#2c3495', strokeWeight: 2, fillOpacity: 0.05, fillColor: '#2c3495' }
              : null
          }
        }
        for (o = 0; o < t.length; o++) t[o]._distance = s(d.lat, d.lng, t[o].lat, t[o].lng)
        var p = (t = t.slice().sort(function (e, t) {
          return e._distance - t._distance
        })).filter(function (e) {
          return e._distance <= 50
        })
        ;((D = p.length), (t = p.length > 0 ? p : [t[0]]))
      } else ((P = null), F && (F.style = null), (t = []))
    } else (l.length, (P = null), F && (F.style = null))
    R(t)
  }
  var ee = document.querySelector('[data-centers="list-item"]')
  ee && ee.remove()
  try {
    F = C.getFeatureLayer('POSTAL_CODE')
  } catch (e) {}
  ;(R(T),
    g.addEventListener('keydown', function (e) {
      'Enter' === e.key && e.preventDefault()
    }),
    g.addEventListener('input', function () {
      clearTimeout(H)
      var e = g.value.trim()
      e.length >= 3
        ? (H = setTimeout(function () {
            X()
          }, 500))
        : 0 === e.length && X()
    }),
    f && f.addEventListener('change', X))
}
export { u as default }
