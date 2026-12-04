import { s as e, i as t, c as n, M as r, S as a, g as o } from './map-pins-BZvOmDA2.js'
var i = { screening: 'Screening', cancer_care: 'Cancer Care', ipn: 'IPN', biomarker: 'Biomarker' }
function l(e) {
  if (i[e]) return i[e]
  var t = e.replace(/_/g, ' ')
  return t.charAt(0).toUpperCase() + t.slice(1)
}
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
async function u(i) {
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
  })(i)
  var u = i.querySelector("[data-centers='list']"),
    p = i.querySelector("[data-centers='map']"),
    m = i.querySelector("[data-custom='centers-zip-field']"),
    f = i.querySelector('.map_filters-right-category-nav'),
    g = i.querySelector('[data-centers="pagination"]'),
    h = document.querySelector('[data-centers="list-item"]').cloneNode(!0),
    v = 'true' === i.getAttribute('data-show-only-screening')
  u.innerHTML = '<p style="padding:1rem;color:#666;">Loading centers...</p>'
  for (var y = i.querySelectorAll('form'), w = 0; w < y.length; w++)
    (y[w].addEventListener('submit', function (e) {
      e.preventDefault()
    }),
      y[w].removeAttribute('data-wf-page-id'),
      y[w].removeAttribute('data-wf-element-id'),
      y[w].removeAttribute('data-name'),
      y[w].removeAttribute('action'))
  var x = i.querySelectorAll('.w-form-done, .w-form-fail')
  for (w = 0; w < x.length; w++) x[w].remove()
  try {
    ;(e({ key: 'AIzaSyDzjnzJImLe2q2uc8ziZYmQVPrI9TDukww', v: 'weekly' }), await t('maps'), await t('marker'))
  } catch (e) {
    return void (p.innerHTML =
      '<p style="padding:1rem;color:red;">Failed to load Google Maps. Please try again later.</p>')
  }
  var b = new google.maps.Map(p, {
      center: { lat: 37.5, lng: -95.7 },
      zoom: 4,
      mapTypeControl: !1,
      streetViewControl: !1,
      mapId: '883ace1c7764e279269aed54',
    }),
    C = { url: o('COE') },
    k = new google.maps.InfoWindow({ disableAutoPan: !0 }),
    E = document.createElement('style')
  ;((E.textContent =
    '.gm-style-iw { background: none !important; box-shadow: none !important; padding: 0 !important; border-radius: 0 !important; max-width: none !important; }.gm-style-iw-d { overflow: auto !important; padding: 0 !important; max-width: none !important; }.gm-style-iw-tc { display: none !important; }.gm-ui-hover-effect { display: none !important; }'),
    document.head.appendChild(E))
  var S = !1,
    T = null
  ;(b.addListener('click', function () {
    ce(!1)
  }),
    document.addEventListener('keydown', function (e) {
      'Escape' === e.key && ce(!0)
    }),
    k.addListener('closeclick', function () {
      ;((S = !1), (T = null))
    }),
    k.addListener('domready', function () {
      var e = document.querySelector('.gm-style-iw')
      e &&
        ((e.onmouseover = function () {
          clearTimeout(R)
        }),
        (e.onmouseout = function () {
          S ||
            (R = setTimeout(function () {
              k.close()
            }, 300))
        }))
    }))
  var L = [],
    q = []
  try {
    var M = fetch('https://go2-worker.nahuel-eba.workers.dev/centers?category=COE'),
      _ = fetch('https://go2-worker.nahuel-eba.workers.dev/centers/designations'),
      A = await M
    if (!A.ok) throw new Error('Facilities HTTP ' + A.status)
    L = (await A.json()).centers || []
    var z = await _
    if (!z.ok) throw new Error('Designations HTTP ' + z.status)
    var I = await z.json()
    if (I.types && I.types.length > 0) for (w = 0; w < I.types.length; w++) q.push(I.types[w].type)
  } catch (e) {
    return void (u.innerHTML = '<p style="padding:1rem;color:red;">Failed to load centers. Please try again later.</p>')
  }
  if (v) {
    if (f) {
      var O = f.closest('.map_filters-right')
      O && O.remove()
    }
    var j = i.querySelector('.map_references')
    j && j.remove()
  } else if (f) {
    f.innerHTML = ''
    for (w = 0; w < q.length; w++) {
      var B = q[w],
        N = l(B),
        P = document.createElement('div')
      P.className = 'multi-step_checkbox-wrapper'
      var F = document.createElement('input')
      ;((F.type = 'checkbox'),
        (F.name = 'designations'),
        (F.id = 'designation-' + B),
        (F.value = B),
        (F.className = 'multi-step_checkbox_icon'),
        (F.checked = !0))
      var H = document.createElement('label')
      ;((H.htmlFor = F.id),
        (H.className = 'form_field-label'),
        (H.textContent = N),
        P.appendChild(F),
        P.appendChild(H),
        f.appendChild(P),
        F.addEventListener('change', pe))
    }
  }
  var D = (function (e) {
    for (var t = [], n = 0; n < e.length; n++) {
      var r = e[n]
      if (r.designations && 0 !== r.designations.length) {
        for (var a = [], o = 0; o < r.designations.length; o++) {
          var i = r.designations[o].type
          i && -1 === a.indexOf(i) && a.push(i)
        }
        for (var l = {}, s = 0; s < r.designations.length; s++) {
          var c,
            d,
            u,
            p,
            m,
            f,
            g,
            h,
            v,
            y = r.designations[s]
          if (
            y.overrides &&
            y.overrides.address &&
            null != y.overrides.address.latitude &&
            null != y.overrides.address.longitude
          ) {
            var w = y.overrides.address
            ;((c = parseFloat(w.latitude)),
              (d = parseFloat(w.longitude)),
              (u = [w.line1, w.line2, w.city, w.state, w.zip].filter(Boolean).join(', ')),
              (p = [w.line1, w.line2].filter(Boolean).join(', ')),
              (m = w.city || ''),
              (f = w.state || ''),
              (g = w.zip || ''),
              (h = y.overrides.phone || r.phone),
              (v = y.overrides.url || r.website))
          } else {
            ;((c = parseFloat(r.latitude)), (d = parseFloat(r.longitude)))
            var x = r.address || {}
            ;((u = [x.line1, x.line2, x.city, x.state, x.zip].filter(Boolean).join(', ')),
              (p = [x.line1, x.line2].filter(Boolean).join(', ')),
              (m = x.city || ''),
              (f = x.state || ''),
              (g = x.zip || ''),
              (h = r.phone),
              (v = r.website))
          }
          if (!isNaN(c) && !isNaN(d)) {
            var b = c + ',' + d
            l[b] ||
              (l[b] = { lat: c, lng: d, address: u, streetAddress: p, city: m, state: f, zip: g, phone: h, website: v })
          }
        }
        r.address
        for (var C = Object.keys(l), k = 0; k < C.length; k++) {
          var E = l[C[k]]
          t.push({
            fid: r.fid,
            name: r.name,
            lat: E.lat,
            lng: E.lng,
            address: E.address,
            streetAddress: E.streetAddress,
            phone: E.phone,
            website: E.website,
            imageUrl: r.image_url,
            zip: E.zip,
            city: E.city,
            state: E.state,
            designationTypes: a,
          })
        }
      }
    }
    return t
  })(L)
  if (v) {
    var U = []
    for (w = 0; w < D.length; w++) -1 !== D[w].designationTypes.indexOf('screening') && U.push(D[w])
    D = U
  }
  var Z = [],
    G = null,
    R = null,
    W = !0,
    Q = 1,
    V = [],
    Y = null,
    J = null,
    K = 0,
    $ = null,
    X = null,
    ee = i.querySelector('[data-centers="search-message"]')
  function te(e) {
    ;((V = e), G && (G.clearMarkers(), (G = null)))
    for (var t = 0; t < Z.length; t++) Z[t].map = null
    if (((Z = []), J && ((J.map = null), (J = null)), ne(), ee))
      if (Y && e.length > 0) {
        var o = Y.city + ', ' + Y.state
        if (K > 0) ee.textContent = e.length + ' center' + (1 !== e.length ? 's' : '') + ' near ' + o
        else {
          var i = Math.round(e[0]._distance)
          ee.textContent = 'Nearest center: ' + i + ' miles from ' + o
        }
        ee.style.display = ''
      } else ee.style.display = 'none'
    if (0 !== e.length) {
      var l = new google.maps.LatLngBounds()
      for (t = 0; t < e.length; t++) {
        var s = e[t],
          c = { lat: s.lat, lng: s.lng },
          d = new google.maps.marker.AdvancedMarkerElement({
            position: c,
            map: null,
            content: n('COE'),
            collisionBehavior: google.maps.CollisionBehavior.REQUIRED_AND_HIDES_OPTIONAL,
            zIndex: 1e3,
            title: s.name + ', GO2 Center of Excellence',
            gmpClickable: !0,
          })
        ;(d.element.addEventListener('mouseenter', le(d, s)),
          d.element.addEventListener('mouseleave', function () {
            S ||
              (R = setTimeout(function () {
                k.close()
              }, 300))
          }),
          d.addEventListener('gmp-click', se(d, s)),
          Z.push(d),
          l.extend(c))
      }
      if (
        ((G = new r({ map: b, markers: Z, renderer: { render: de }, algorithm: new a({ radius: 60, minPoints: 3 }) })),
        J && ((J.map = null), (J = null)),
        Y)
      ) {
        var u = document.createElement('div')
        ;((u.style.cssText =
          'width:20px;height:20px;background:#4285F4;border:3px solid #fff;border-radius:50%;box-shadow:0 2px 6px rgba(0,0,0,0.3);'),
          (J = new google.maps.marker.AdvancedMarkerElement({
            position: { lat: Y.lat, lng: Y.lng },
            map: b,
            content: u,
            zIndex: 9999,
            title: 'Your search location',
          })),
          l.extend({ lat: Y.lat, lng: Y.lng }))
      }
      W
        ? (b.setCenter({ lat: 37.5, lng: -95.7 }), b.setZoom(4), (W = !1))
        : Y
          ? (b.fitBounds(l, { padding: 50 }),
            google.maps.event.addListenerOnce(b, 'bounds_changed', function () {
              b.getZoom() > 13 && b.setZoom(13)
            }))
          : Z.length > 1
            ? b.fitBounds(l)
            : 1 === Z.length && (b.setCenter(Z[0].position), b.setZoom(14))
    }
  }
  function ne() {
    if (((u.innerHTML = ''), g && (g.innerHTML = ''), 0 !== V.length)) {
      var e = Math.ceil(V.length / 3)
      ;(Q > e && (Q = e), Q < 1 && (Q = 1))
      var t = 3 * (Q - 1),
        n = t + 3
      n > V.length && (n = V.length)
      for (var r = t; r < n; r++) {
        var a = V[r],
          o = h.cloneNode(!0)
        o.dataset.id = a.fid
        var i = o.querySelector('[data-center="icon"]')
        i && ((i.src = C.url), (i.alt = ''))
        var s = o.querySelector('[data-center="image"]')
        s && (d(a.imageUrl) ? ((s.src = d(a.imageUrl)), (s.alt = a.name)) : s.remove())
        var c = o.querySelector('[data-custom="center-name"]')
        c && (c.textContent = a.name)
        var p = o.querySelector('[data-custom="center-type"]')
        if (p) {
          for (var m = [], f = 0; f < a.designationTypes.length; f++) m.push(l(a.designationTypes[f]))
          p.textContent = m.join(', ')
        }
        var v = o.querySelector('[data-custom="center-address"]')
        v && (v.textContent = a.streetAddress)
        var y = o.querySelector('[data-custom="center-city-state"]')
        y && (y.textContent = [a.city, a.state].filter(Boolean).join(', '))
        var w = o.querySelector('[data-centers="phone"]')
        w &&
          (a.phone
            ? ((w.textContent = a.phone), (w.href = 'tel:' + a.phone.replace(/[^+\d]/g, '')))
            : w.parentElement && w.parentElement.remove())
        var x = o.querySelector('[data-center="website"]')
        x && (d(a.website) ? (x.href = d(a.website)) : x.remove())
        var b = o.querySelector('[data-centers="directions"]')
        ;(b &&
          (b.href =
            'https://www.google.com/maps/dir/?api=1&destination=' + a.lat + ',' + a.lng + '&travelmode=driving'),
          o.addEventListener('click', ie(a)),
          u.appendChild(o))
      }
      e > 1 &&
        g &&
        (function (e, t) {
          e.style.cssText = 'display:flex;justify-content:center;align-items:center;gap:4px;padding:12px 8px;'
          var n = document.createElement('button')
          ;((n.textContent = '‹'),
            (n.disabled = 1 === Q),
            (n.style.cssText = ae(!1, n.disabled)),
            n.addEventListener('click', function () {
              Q > 1 && (Q--, ne(), (u.scrollTop = 0))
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
              })(Q, t, 3),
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
              var s = o === Q
              ;((l.style.cssText = ae(s, !1)), l.addEventListener('click', re(o)), e.appendChild(l))
            }
          }
          var c = document.createElement('button')
          ;((c.textContent = '›'),
            (c.disabled = Q === t),
            (c.style.cssText = ae(!1, c.disabled)),
            c.addEventListener('click', function () {
              Q < t && (Q++, ne(), (u.scrollTop = 0))
            }),
            e.appendChild(c))
        })(g, e)
    } else u.innerHTML = '<p style="padding:1rem;color:#666;">No centers match your search.</p>'
  }
  function re(e) {
    return function () {
      ;((Q = e), ne(), (u.scrollTop = 0))
    }
  }
  function ae(e, t) {
    var n =
      'min-width:32px;height:32px;border:1px solid #ddd;border-radius:4px;font-size:14px;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;padding:0 6px;'
    return e
      ? n + 'background:#2c3495;color:#fff;border-color:#2c3495;font-weight:700;'
      : t
        ? n + 'background:#f5f5f5;color:#ccc;cursor:default;'
        : n + 'background:#fff;color:#333;'
  }
  function oe(e) {
    var t = h.cloneNode(!0)
    t.style.maxWidth = '18.5rem'
    var n = t.querySelector('[data-center="icon"]')
    n && ((n.src = C.url), (n.alt = ''))
    var r = t.querySelector('[data-center="image"]')
    r &&
      (d(e.imageUrl)
        ? ((r.src = d(e.imageUrl)), (r.alt = e.name), (r.style.maxHeight = '8rem'), (r.style.objectFit = 'cover'))
        : r.remove())
    var a = t.querySelector('[data-custom="center-name"]')
    a && (a.textContent = e.name)
    var o = t.querySelector('[data-custom="center-type"]')
    if (o) {
      for (var i = [], s = 0; s < e.designationTypes.length; s++) i.push(l(e.designationTypes[s]))
      o.textContent = i.join(', ')
    }
    var c = t.querySelector('[data-custom="center-address"]')
    c && (c.textContent = e.streetAddress)
    var u = t.querySelector('[data-custom="center-city-state"]')
    u && (u.textContent = [e.city, e.state].filter(Boolean).join(', '))
    var p = t.querySelector('[data-centers="phone"]')
    p &&
      (e.phone
        ? ((p.textContent = e.phone), (p.href = 'tel:' + e.phone.replace(/[^+\d]/g, '')))
        : p.parentElement && p.parentElement.remove())
    var m = t.querySelector('[data-center="website"]')
    m && (d(e.website) ? (m.href = d(e.website)) : m.remove())
    var f = t.querySelector('[data-centers="directions"]')
    return (
      f &&
        (f.href = 'https://www.google.com/maps/dir/?api=1&destination=' + e.lat + ',' + e.lng + '&travelmode=driving'),
      t
    )
  }
  function ie(e) {
    return function () {
      ;(b.setCenter({ lat: e.lat, lng: e.lng }), b.setZoom(14))
      for (var t = 0; t < Z.length; t++) {
        var n = Z[t].position
        if (n.lat === e.lat && n.lng === e.lng) {
          ;(k.setContent(oe(e)), k.open({ map: b, anchor: Z[t] }))
          break
        }
      }
    }
  }
  function le(e, t) {
    return function () {
      ;(clearTimeout(R), S || (k.setContent(oe(t)), k.open({ map: b, anchor: e, shouldFocus: !1 })))
    }
  }
  function se(e, t) {
    return function () {
      ;(clearTimeout(R), (S = !0), (T = e), k.setContent(oe(t)), k.open({ map: b, anchor: e, shouldFocus: !0 }))
    }
  }
  function ce(e) {
    if (S) {
      var t = T
      ;((S = !1), (T = null), k.close(), e && t && t.element && t.element.focus())
    }
  }
  function de(e) {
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
  ;(ee &&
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
    })(i, ee),
    ee && (ee.style.display = 'none'))
  var ue = 0
  async function pe() {
    var e = ++ue
    Q = 1
    var t = D,
      n = []
    if (!v && f)
      for (var r = f.querySelectorAll('input[name="designations"]:checked'), a = 0; a < r.length; a++)
        n.push(r[a].value)
    if (v || 0 !== n.length) {
      if (n.length > 0) {
        var o = []
        for (a = 0; a < t.length; a++) {
          for (var i = t[a], l = !1, d = 0; d < n.length; d++)
            if (-1 !== i.designationTypes.indexOf(n[d])) {
              l = !0
              break
            }
          l && o.push(i)
        }
        t = o
      }
    } else t = []
    var u = m.value.trim()
    if (u.length >= 3) {
      var p = await (async function (e) {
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
      })(u)
      if (e !== ue) return
      if (p) {
        if (((Y = { lat: p.lat, lng: p.lng, city: p.city, state: p.state }), p.placeId && X)) {
          var g = p.placeId
          X.style = function (e) {
            return e.feature.placeId === g
              ? { strokeColor: '#2c3495', strokeWeight: 2, fillOpacity: 0.05, fillColor: '#2c3495' }
              : null
          }
        }
        for (a = 0; a < t.length; a++) t[a]._distance = s(p.lat, p.lng, t[a].lat, t[a].lng)
        var h = (t = t.slice().sort(function (e, t) {
          return e._distance - t._distance
        })).filter(function (e) {
          return e._distance <= 50
        })
        ;((K = h.length), (t = h.length > 0 ? h : [t[0]]))
      } else ((Y = null), X && (X.style = null), (t = []))
    } else (u.length, (Y = null), X && (X.style = null))
    te(t)
  }
  var me = document.querySelector('[data-centers="list-item"]')
  me && me.remove()
  try {
    X = b.getFeatureLayer('POSTAL_CODE')
  } catch (e) {}
  ;(te(D),
    m.addEventListener('keydown', function (e) {
      'Enter' === e.key && e.preventDefault()
    }),
    m.addEventListener('input', function () {
      clearTimeout($)
      var e = m.value.trim()
      e.length >= 3
        ? ($ = setTimeout(function () {
            pe()
          }, 500))
        : 0 === e.length && pe()
    }))
}
export { u as default }
