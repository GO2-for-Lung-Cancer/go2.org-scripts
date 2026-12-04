import { V as t } from './a11y-BN2rHhrW.js'
async function e(e) {
  if ('true' === e?.dataset?.stateMapInitialized) return
  e?.dataset && (e.dataset.stateMapInitialized = 'true')
  const r = await (async function (t) {
    if (t?.matches?.('#state-map')) return t
    let e = t?.querySelector?.('#state-map')
    if (e) return e
    if (((e = document.getElementById('state-map')), e)) return e
    for (let r = 0; r < 20; r++) {
      if ((await i(50), t?.matches?.('#state-map'))) return t
      if (((e = t?.querySelector?.('#state-map')), e)) return e
      if (((e = document.getElementById('state-map')), e)) return e
    }
    return null
  })(e)
  if (!r) return
  const a = new URL('7bff66f25b31d775.html', import.meta.url).href
  let o = ''
  try {
    const t = await fetch(a, { cache: 'force-cache' })
    if (!t.ok) return
    o = await t.text()
  } catch (t) {
    return
  }
  ;((r.innerHTML = o),
    (function () {
      if (void 0 === window.jQuery) return
      window.jQuery(function (e) {
        var i = document.getElementById('usjsmapwrapper') ? 'usjsmapwrapper' : 'usmapwrapper',
          r = document.querySelector('[id^="usjsmap_"]') ? 'usjsmap_' : 'usmap_',
          a = document.querySelector('[id^="usjsvn_"]') ? 'usjsvn_' : 'usvn_',
          o = {
            Alabama: { score: 61, metCriteria: 7, totalCriteria: 10 },
            Alaska: { score: 23, metCriteria: 4, totalCriteria: 10 },
            Arizona: { score: 38, metCriteria: 5, totalCriteria: 10 },
            Arkansas: { score: 59, metCriteria: 7, totalCriteria: 10 },
            California: { score: 88, metCriteria: 9, totalCriteria: 10 },
            Colorado: { score: 93, metCriteria: 9, totalCriteria: 10 },
            Connecticut: { score: 77, metCriteria: 8, totalCriteria: 10 },
            Delaware: { score: 45, metCriteria: 5, totalCriteria: 10 },
            Florida: { score: 48, metCriteria: 6, totalCriteria: 10 },
            Georgia: { score: 75, metCriteria: 8, totalCriteria: 10 },
            Hawaii: { score: 66, metCriteria: 6, totalCriteria: 10 },
            Idaho: { score: 55, metCriteria: 6, totalCriteria: 10 },
            Illinois: { score: 79, metCriteria: 8, totalCriteria: 10 },
            Indiana: { score: 91, metCriteria: 9, totalCriteria: 10 },
            Iowa: { score: 98, metCriteria: 10, totalCriteria: 10 },
            Kansas: { score: 77, metCriteria: 8, totalCriteria: 10 },
            Kentucky: { score: 100, metCriteria: 10, totalCriteria: 10 },
            Louisiana: { score: 61, metCriteria: 6, totalCriteria: 10 },
            Maine: { score: 64, metCriteria: 7, totalCriteria: 10 },
            Maryland: { score: 64, metCriteria: 7, totalCriteria: 10 },
            Massachusetts: { score: 48, metCriteria: 5, totalCriteria: 10 },
            Michigan: { score: 77, metCriteria: 8, totalCriteria: 10 },
            Minnesota: { score: 54, metCriteria: 7, totalCriteria: 10 },
            Mississippi: { score: 16, metCriteria: 3, totalCriteria: 10 },
            Missouri: { score: 70, metCriteria: 8, totalCriteria: 10 },
            Montana: { score: 68, metCriteria: 7, totalCriteria: 10 },
            Nebraska: { score: 75, metCriteria: 8, totalCriteria: 10 },
            Nevada: { score: 46, metCriteria: 6, totalCriteria: 10 },
            'New Hampshire': { score: 23, metCriteria: 4, totalCriteria: 10 },
            'New Jersey': { score: 61, metCriteria: 7, totalCriteria: 10 },
            'New Mexico': { score: 48, metCriteria: 6, totalCriteria: 10 },
            'New York': { score: 57, metCriteria: 6, totalCriteria: 10 },
            'North Carolina': { score: 64, metCriteria: 7, totalCriteria: 10 },
            'North Dakota': { score: 41, metCriteria: 5, totalCriteria: 10 },
            Ohio: { score: 79, metCriteria: 8, totalCriteria: 10 },
            Oklahoma: { score: 75, metCriteria: 8, totalCriteria: 10 },
            Oregon: { score: 43, metCriteria: 5, totalCriteria: 10 },
            Pennsylvania: { score: 50, metCriteria: 6, totalCriteria: 10 },
            'Rhode Island': { score: 84, metCriteria: 9, totalCriteria: 10 },
            'South Carolina': { score: 34, metCriteria: 4, totalCriteria: 10 },
            'South Dakota': { score: 63, metCriteria: 7, totalCriteria: 10 },
            Tennessee: { score: 54, metCriteria: 6, totalCriteria: 10 },
            Texas: { score: 55, metCriteria: 6, totalCriteria: 10 },
            Utah: { score: 45, metCriteria: 6, totalCriteria: 10 },
            Vermont: { score: 61, metCriteria: 7, totalCriteria: 10 },
            Virginia: { score: 79, metCriteria: 8, totalCriteria: 10 },
            Washington: { score: 13, metCriteria: 2, totalCriteria: 10 },
            'Washington, D.C.': { score: 73, metCriteria: 8, totalCriteria: 10 },
            'West Virginia': { score: 64, metCriteria: 7, totalCriteria: 10 },
            Wisconsin: { score: 30, metCriteria: 5, totalCriteria: 10 },
            Wyoming: { score: 52, metCriteria: 6, totalCriteria: 10 },
          }
        function n(t) {
          return t >= 85 ? 'score-85-100' : t >= 70 ? 'score-70-84' : t >= 55 ? 'score-55-69' : 'score-below-55'
        }
        function s() {
          e(`[id^="${r}"]`).each(function () {
            var t = e(this),
              i = t.attr('class')
            if (i) {
              var r = i.match(/\b([a-z-]+)\b/)
              if (r && r[1]) {
                var a = r[1].replace(/-/g, ' ').replace(/\b\w/g, function (t) {
                  return t.toUpperCase()
                })
                ;('Washington Dc' === a && (a = 'Washington, D.C.'), o[a] && t.addClass(n(o[a].score)))
              }
            }
          })
        }
        function c() {
          ;(e(document).on('mouseenter', `[id^="${r}"], [id^="${a}"]`, function () {
            var t = u(this)
            t && t.classList.add('usvn-hover')
          }),
            e(document).on('mouseleave', `[id^="${r}"], [id^="${a}"]`, function () {
              var t = u(this)
              t && t.classList.remove('usvn-hover')
            }))
        }
        function l(t) {
          if (!t) return ''
          var e = t.replace(/-/g, ' ').replace(/\b\w/g, function (t) {
            return t.toUpperCase()
          })
          return ('Washington Dc' === e && (e = 'Washington, D.C.'), e)
        }
        function d(t) {
          return t
            ? l(
                (t.getAttribute('class') || '')
                  .split(/\s+/)
                  .filter(Boolean)
                  .find(function (t) {
                    return (
                      t && !t.startsWith('score-') && 'st0' !== t && 'state' !== t && 'active' !== t && /[a-z]/i.test(t)
                    )
                  })
              )
            : ''
        }
        function u(t) {
          if (!t || !t.id) return null
          if (t.id.startsWith(r)) return t
          if (t.id.startsWith(a)) {
            var e = t.id.split('_')[1]
            return document.getElementById(r + e)
          }
          return null
        }
        function m(t, i) {
          if (o[i]) {
            var r = o[i],
              a = r.score,
              n = (r.metCriteria / r.totalCriteria) * 100,
              s = a >= 85 ? '#3C3494' : '#bd2b27',
              c = '#7ad0e4',
              l = '#f0f0f0',
              d = e('<div class="go2-usm-info"></div>')
            d.append('<p class="go2-usm-title">' + i + '</p>')
            var u = e('<div class="rings-container"></div>'),
              m = e('<svg class="ring-svg" viewBox="0 0 100 100"></svg>'),
              p = e('<svg class="ring-svg" viewBox="0 0 100 100"></svg>'),
              f = e('<div class="center-circle"></div>'),
              v = e('<span class="score-text" data-value="' + a + '">' + a + '%</span>').css('color', s)
            ;(f.append(v),
              u.append(m),
              u.append(p),
              u.append(f),
              d.append(u),
              d.append('<p class="main-score-label">GO2 CCC Lung Score</p>'))
            var h = e('<div class="legend-container"></div>'),
              g = e('<div class="legend-item"></div>')
            ;(g.append('<p class="legend-title">GO2 Score</p>'),
              g.append(
                '<div class="legend-indicator"><div class="color-dot" style="background-color: ' +
                  s +
                  ';"></div><span class="legend-value">' +
                  a +
                  '%</span></div>'
              ))
            var w = e('<div class="legend-item"></div>')
            ;(w.append('<p class="legend-title">Criteria Met</p>'),
              w.append(
                '<div class="legend-indicator"><div class="color-dot" style="background-color: ' +
                  c +
                  ';"></div><span class="legend-value">' +
                  r.metCriteria +
                  ' of ' +
                  r.totalCriteria +
                  '</span></div>'
              ),
              h.append(g),
              h.append(w),
              d.append(h),
              t.empty().append(d),
              C(m[0], n, c, 42, 10, l),
              C(p[0], a, s, 30, 10, l))
          } else t.html('<div class="go2-usm-info"><p>Data not available for ' + i + '</p></div>')
        }
        function C(t, e, i, r, a, o) {
          for (var n = 50; t.firstChild; ) t.removeChild(t.firstChild)
          var s = document.createElementNS('http://www.w3.org/2000/svg', 'circle')
          if (
            (s.setAttribute('cx', n),
            s.setAttribute('cy', n),
            s.setAttribute('r', r),
            s.setAttribute('fill', 'none'),
            s.setAttribute('stroke', o),
            s.setAttribute('stroke-width', a),
            t.appendChild(s),
            e && !(e <= 0))
          ) {
            if (e >= 100) {
              var c = document.createElementNS('http://www.w3.org/2000/svg', 'circle')
              return (
                c.setAttribute('cx', n),
                c.setAttribute('cy', n),
                c.setAttribute('r', r),
                c.setAttribute('fill', 'none'),
                c.setAttribute('stroke', i),
                c.setAttribute('stroke-width', a),
                c.setAttribute('stroke-linecap', 'round'),
                void t.appendChild(c)
              )
            }
            var l = -90,
              d = (e / 100) * 360 - 90,
              u =
                'M ' +
                (n + r * Math.cos((l * Math.PI) / 180)) +
                ',' +
                (n + r * Math.sin((l * Math.PI) / 180)) +
                ' A ' +
                r +
                ',' +
                r +
                ' 0 ' +
                (e > 50 ? 1 : 0) +
                ',1 ' +
                (n + r * Math.cos((d * Math.PI) / 180)) +
                ',' +
                (n + r * Math.sin((d * Math.PI) / 180)),
              m = document.createElementNS('http://www.w3.org/2000/svg', 'path')
            ;(m.setAttribute('d', u),
              m.setAttribute('fill', 'none'),
              m.setAttribute('stroke', i),
              m.setAttribute('stroke-width', a),
              m.setAttribute('stroke-linecap', 'round'),
              t.appendChild(m))
          }
        }
        function p() {
          var t = !1,
            i = null,
            n = !1,
            s = null
          function c(t) {
            t.css({ position: 'absolute', pointerEvents: 'none', zIndex: 99999 })
          }
          function l(t) {
            var i = e('#tipusmap')
            if (i.length && (c(i), i.is(':visible'))) {
              var r = 18,
                a = t.pageX + r,
                o = t.pageY + r,
                n = i.outerWidth() || 0,
                s = i.outerHeight() || 0,
                l = e(window).scrollLeft() + e(window).width() - n - 10,
                d = e(window).scrollTop() + e(window).height() - s - 10
              ;(a > l && (a = t.pageX - n - r), o > d && (o = t.pageY - s - r), i.css({ left: a, top: o }))
            }
          }
          function C(r) {
            if (r) {
              var a = e('#tipusmap')
              if (a.length && (a.css('display', 'block'), c(a), o[r] && r !== i && !t)) {
                ;((t = !0), (i = r))
                try {
                  m(a, r)
                } finally {
                  setTimeout(function () {
                    t = !1
                  }, 0)
                }
              }
            }
          }
          function p() {
            var t = e('#tipusmap')
            t.length && t.css('display', 'none')
          }
          ;(e(document).on('mouseover', `[id^="${r}"], [id^="${a}"]`, function (t) {
            var e = u(this)
            e && (C(d(e)), l(t))
          }),
            e(document).on('mousemove', `[id^="${r}"], [id^="${a}"]`, function (t) {
              ;((s = t),
                n ||
                  ((n = !0),
                  requestAnimationFrame(function () {
                    ;((n = !1), s && l(s))
                  })))
            }),
            e(document).on('mouseout', `[id^="${r}"], [id^="${a}"]`, function () {
              p()
            }),
            new MutationObserver(function () {
              if (!t) {
                var i = e('#tipusmap')
                if (i.length && i.is(':visible')) {
                  c(i)
                  var r = i.find('.go2-usm-title'),
                    a = r.length ? r.text().trim() : ''
                  a && o[a] && C(a)
                }
              }
            }).observe(document.body, { childList: !0, subtree: !0, attributes: !0, attributeFilter: ['style'] }))
        }
        function f() {
          var t = 95,
            n = ['#3C3494', '#7ad0e4', '#bd2b27', '#eaafad']
          if ('undefined' == typeof confetti) {
            var s = document.createElement('script')
            ;((s.src = 'https://cdn.jsdelivr.net/npm/canvas-confetti@1.6.0/dist/confetti.browser.min.js'),
              (s.async = !0),
              document.head.appendChild(s),
              (s.onload = function () {
                d()
                var t = document.getElementById(i)
                t && (t.style.opacity = '1')
              }))
          } else {
            d()
            var c = document.getElementById(i)
            c && (c.style.opacity = '1')
          }
          function d() {
            var i = {}
            ;(e(`[id^="${r}"], [id^="${a}"]`).on('mouseover', function (n) {
              var s, c
              if (
                (this.id.startsWith(r)
                  ? ((s = this.id.split('_')[1]), (c = e(this)))
                  : this.id.startsWith(a) && ((s = this.id.split('_')[1]), (c = e('#' + r + s))),
                c && c.length && !i[s])
              ) {
                var d = (c.attr('class') || '').match(/\b([a-z-]+)\b/)
                if (d && d[1]) {
                  var C = l(d[1])
                  if (o[C] && o[C].score >= t) {
                    ;((i[s] = !0),
                      setTimeout(function () {
                        i[s] = !1
                      }, 1e3))
                    var p = u(c[0])
                    ;(p || (p = { x: n.clientX, y: n.clientY }), m(p.x / window.innerWidth, p.y / window.innerHeight))
                  }
                }
              }
            }),
              e(`[id^="${r}"], [id^="${a}"]`).on('mouseleave', function () {
                var t = this.id.split('_')[1]
                setTimeout(function () {
                  i[t] = !1
                }, 500)
              }))
          }
          function u(t) {
            try {
              var e = t.getBoundingClientRect()
              return { x: e.left + e.width / 2, y: e.top + e.height / 2 }
            } catch (t) {
              return null
            }
          }
          function m(t, e) {
            ;((t = t || 0.5),
              (e = e || 0.5),
              confetti({
                particleCount: window.confettiSettings.particleCount,
                spread: window.confettiSettings.spread,
                origin: { x: t, y: e },
                colors: window.confettiSettings.colors,
                disableForReducedMotion: !0,
                shapes: window.confettiSettings.shapes,
              }))
          }
          window.confettiSettings = {
            threshold: 95,
            particleCount: 100,
            spread: 70,
            colors: n,
            shapes: ['square', 'circle'],
          }
        }
        function v() {
          var e = document.getElementById(i)
          if (e && 'true' !== e.nextElementSibling?.dataset?.stateMapText) {
            var r = document.createElement('div')
            ;((r.dataset.stateMapText = 'true'), (r.style.cssText = t))
            var a = document.createElement('p')
            ;((a.textContent = 'GO2 CCC Lung Score by state'), r.appendChild(a))
            var n = document.createElement('ul')
            ;(Object.keys(o)
              .sort()
              .forEach(function (t) {
                var e = o[t],
                  i = document.createElement('li')
                ;((i.textContent =
                  t + ': GO2 score ' + e.score + '%, ' + e.metCriteria + ' of ' + e.totalCriteria + ' criteria met'),
                  n.appendChild(i))
              }),
              r.appendChild(n),
              e.setAttribute('aria-hidden', 'true'),
              e.insertAdjacentElement('afterend', r))
          }
        }
        ;(s(), v(), c(), p(), f())
      })
    })())
}
function i(t) {
  return new Promise((e) => setTimeout(e, t))
}
export { e as default }
