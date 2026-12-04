import {
  U as e,
  V as t,
  W as a,
  X as r,
  Y as l,
  b as i,
  g as n,
  c as o,
  R as s,
  Z as c,
  J as d,
  $ as u,
} from './AnimatedTheme-03y0C9x5.js'
import { d as p } from './a11y-BN2rHhrW.js'
import { P as g, a as m } from './PieSeries-XIpeJbT2.js'
import { B as f } from './Bullet-D_r7PWxe.js'
async function h(h) {
  ;(e('AM5C-5405-1606-1671-1138'),
    document.querySelectorAll('[data-graphic]').forEach((e) => {
      const h = e.getAttribute('data-graphic-type') || 'pie',
        b = e.getAttribute('data-graphic-label-color') || '#2C3495',
        A = e.getAttribute('data-graphic-slice-border-color') || '#F8F9FB',
        y = e.getAttribute('data-graphic-slice-fill-color1') || '#6F4B86',
        v = e.getAttribute('data-graphic-slice-fill-color2') || '#B9DDE6',
        k = {
          label: e.getAttribute('data-graphic-item1-label') || 'Item 1',
          percentage: parseFloat(e.getAttribute('data-graphic-item1-percentage') || 15),
          url: e.getAttribute('data-graphic-item1-url') || '/lung-cancer/types-of-lung-cancer/small-cell-lung-cancer',
        },
        w = {
          label: e.getAttribute('data-graphic-item2-label') || 'Item 2',
          percentage: parseFloat(e.getAttribute('data-graphic-item2-percentage') || 85),
          url:
            e.getAttribute('data-graphic-item2-url') || '/lung-cancer/types-of-lung-cancer/non-small-cell-lung-cancer',
        },
        x = [
          { type: k.label, value: k.percentage, url: k.url },
          { type: w.label, value: w.percentage, url: w.url },
        ],
        B = 'false' !== e.getAttribute('data-graphic-links')
      'pie' === h &&
        (p(
          e,
          e.getAttribute('aria-label') || 'Pie chart',
          x.map((e) => ({ label: e.type, value: e.value, url: B ? e.url : '' }))
        ),
        (function ({ element: e, labelColor: p, sliceBorderColor: h, sliceFillColors: b, data: A, enableLinks: y }) {
          t(function () {
            const t = a.new(e)
            t.setThemes([r.new(t)])
            const v = l(i.fromString(p)),
              k = l(i.fromString(h)),
              w = l(i.fromString(b[0])),
              x = l(i.fromString(b[1])),
              B = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16,
              C = Math.round(2.5 * B),
              S = t.container.children.push(g.new(t, { layout: t.horizontalLayout, startAngle: 250, endAngle: 610 })),
              F = S.series.push(
                m.new(t, { valueField: 'value', categoryField: 'type', alignLabels: !1, radius: n(80) })
              )
            ;(F.get('colors').set('colors', [w, x]),
              F.slices.template.setAll({
                stroke: k,
                strokeWidth: 10,
                strokeOpacity: 1,
                interactive: !1,
                tooltipText: '',
              }),
              F.slices.template.set('toggleKey', void 0),
              F.slices.template.events.on('pointerdown', (e) => e.event?.stopPropagation?.()),
              F.labelsContainer.setAll({ layer: 100 }),
              F.ticksContainer.setAll({ layer: 90 }),
              F.labels.template.setAll({
                text: y ? '{type} ↗' : '{type}',
                populateText: !0,
                inside: !1,
                radius: C,
                fontSize: 18,
                fontWeight: '600',
                fill: v,
                paddingLeft: Math.round(1.2 * B),
                paddingRight: Math.round(1.2 * B),
                paddingTop: Math.round(0.6 * B),
                paddingBottom: Math.round(0.6 * B),
                interactive: y,
                cursorOverStyle: y ? 'pointer' : 'default',
                centerX: o,
                textAlign: 'center',
                oversizedBehavior: 'wrap',
              }),
              F.ticks.template.setAll({ visible: !1 }),
              F.events.on('datavalidated', () => {
                F.dataItems.forEach((e) => {
                  const a = e.get('label')
                  if (!a) return
                  const r = s.new(t, {
                    fill: l(16777215),
                    fillOpacity: 1,
                    stroke: v,
                    strokeWidth: 1,
                    strokeOpacity: 1,
                    cornerRadiusTL: 4,
                    cornerRadiusTR: 4,
                    cornerRadiusBR: 4,
                    cornerRadiusBL: 4,
                  })
                  ;(a.set('background', r),
                    y &&
                      (a.events.on('pointerover', () => {
                        ;(r.animate({ key: 'fill', to: v, duration: 300, easing: c(u) }),
                          a.animate({ key: 'fill', to: l(16777215), duration: 300, easing: c(u) }))
                      }),
                      a.events.on('pointerout', () => {
                        ;(r.animate({ key: 'fill', to: l(16777215), duration: 300, easing: c(u) }),
                          a.animate({ key: 'fill', to: v, duration: 300, easing: c(u) }))
                      })))
                })
              }),
              y &&
                F.labels.template.events.on('pointerdown', (e) => {
                  const t = e.target.dataItem?.dataContext?.url
                  t && (window.location.href = t)
                }),
              F.data.setAll(A),
              F.bullets.push(function (e, t, a) {
                const r = 0 === t.dataItems.indexOf(a) ? l(16777215) : v
                return f.new(e, {
                  sprite: d.new(e, {
                    text: "{valuePercentTotal.formatNumber('0.')}%",
                    populateText: !0,
                    centerX: o,
                    centerY: o,
                    fontSize: 20,
                    fontWeight: '800',
                    fill: r,
                  }),
                })
              }))
            const z = () => {
              if (t.isDisposed()) return
              const a = e.offsetWidth || t.dom.clientWidth || window.innerWidth
              let r, l, i, s, c
              a < 400
                ? ((r = 90), (l = 0.2), (i = 12), (s = 0.95), (c = 28))
                : a < 480
                  ? ((r = 88), (l = 0.3), (i = 13), (s = 0.9), (c = 28))
                  : a < 768
                    ? ((r = 85), (l = 0.5), (i = 15), (s = 0.85), (c = 32))
                    : ((r = 80), (l = 1), (i = 18), (s = 0.7), (c = 38.75))
              const d = C * l,
                u = a * s
              ;(F.set('radius', n(r)),
                F.labels.template.setAll({ radius: d, fontSize: i, maxWidth: u, centerX: o, textAlign: 'center' }))
              const p = a < 480 ? Math.round(0.15 * a) : 0
              ;(F.dataItems.forEach((e, t) => {
                const a = e.get('label')
                if (
                  a &&
                  (a._nudgeAdapter && (a.adapters.remove('x', a._nudgeAdapter), (a._nudgeAdapter = null)), p > 0)
                ) {
                  const e = (e) => (0 === t ? e - p : e + p)
                  ;(a.adapters.add('x', e), (a._nudgeAdapter = e))
                }
              }),
                (e.style.height = `${c}rem`))
            }
            ;(z(),
              window.addEventListener('resize', () => {
                t.isDisposed() || (t.resize(), t.events.once('frameended', z))
              }),
              F.appear(700),
              S.appear(700, 50))
          })
        })({ element: e, labelColor: b, sliceBorderColor: A, sliceFillColors: [y, v], data: x, enableLinks: B }))
    }))
}
export { h as default }
