async function e(e) {
  const n = e.querySelector('[data-events="source"]'),
    a = Array.from(n ? n.querySelectorAll('[data-events="event-element"]') : []),
    r = e.querySelector('[data-events="list"]'),
    o = e.querySelector('[data-events="event-template"]'),
    s = [],
    i = [],
    l = e.querySelector('[data-events="select-cities"]'),
    c = e.querySelector('[data-events="select-type"]'),
    d = e.querySelector('[data-events="search"] input'),
    m = e.querySelector('[data-events="next"]'),
    u = e.querySelector('[data-events="prev"]'),
    v = e.querySelector('[data-events="empty"]'),
    p = e.querySelector('form')
  if (
    (p &&
      p.addEventListener('submit', (e) => {
        ;(e.preventDefault(), e.stopPropagation())
      }),
    !r)
  )
    return
  const y = (e, t) => {
    try {
      const n = new Intl.DateTimeFormat('en-US', {
          timeZone: t,
          hour: 'numeric',
          minute: '2-digit',
          hour12: !0,
          timeZoneName: 'short',
        }),
        a = Object.fromEntries(n.formatToParts(e).map((e) => [e.type, e.value]))
      let r = (a.dayPeriod || '').toLowerCase()
      ;('am' === r && (r = 'a.m.'), 'pm' === r && (r = 'p.m.'))
      let o = (a.timeZoneName || '').replace(/([A-Z])(D|S)(T)/i, '$1$3')
      return `${a.hour}:${a.minute} ${r} ${o}`
    } catch (e) {
      return ''
    }
  }
  ;(a.forEach((e) => {
    const t = e.querySelector('[data-events="DD"]'),
      n = e.querySelector('[data-events="MMM-YYYY"]'),
      a = e.querySelector('[data-custom="start-end-date"]'),
      o = e.querySelector('[data-custom="location"]'),
      { startDate: l, endDate: c, timezone: d } = e.dataset
    if (l && c && d)
      try {
        const m = new Date(l),
          u = new Date(c)
        if (isNaN(m) || isNaN(u)) throw new Error('Invalid date format')
        const v = new Date(),
          p = (e) => Date.UTC(e.getUTCFullYear(), e.getUTCMonth(), e.getUTCDate())
        if (p(u) + 864e5 <= p(v)) return void (e.parentElement && e.parentElement.remove())
        const h = new Intl.DateTimeFormat('en-US', { timeZone: d, day: '2-digit', month: 'short', year: 'numeric' }),
          f = Object.fromEntries(h.formatToParts(m).map((e) => [e.type, e.value]))
        ;(t && (t.textContent = f.day), n && (n.textContent = `${f.month} ${f.year}`))
        const w = (e.dataset.type || '').trim()
        if (a) {
          if ('virtual' === w.toLowerCase()) {
            const e = y(m, 'America/Los_Angeles'),
              t = y(m, 'America/New_York')
            a.textContent = `${e} / ${t}`
          } else a.textContent = y(m, d)
        }
        if (o) {
          const t = (e.dataset.address1 || '').trim(),
            n = (e.dataset.address2 || '').trim(),
            a = (e.dataset.city || '').trim(),
            r = [t, n, a, (e.dataset.province || '').trim()].filter(Boolean)
          o.textContent = r.join(', ')
        }
        const C = e.dataset.city || ''
        ;('' !== C && s.push(C), '' !== w && i.push(w), r.appendChild(e))
      } catch (t) {
        e.parentElement && e.parentElement.remove()
      }
    else e.parentElement && e.parentElement.remove()
  }),
    o && o.remove(),
    n && n.remove())
  const h = [...new Set(s)].sort()
  t(l, h, 'All locations')
  const f = [...new Set(i)].sort()
  t(c, f, 'All types')
  let w = 1
  const C = document.createElement('div')
  let E
  function S(e = !1) {
    const t = (l && l.value ? l.value : '').trim(),
      n = (c && c.value ? c.value : '').trim(),
      a = (d && d.value ? d.value : '').trim().toLowerCase(),
      o = Array.from(r.querySelectorAll('[data-events="event-element"]')),
      s = [],
      i = a
        ? a
            .split('/')
            .map((e) => e.trim())
            .filter(Boolean)
        : []
    o.forEach((e) => {
      const a = (e.dataset.city || '').trim().toLowerCase()
      ;(e.dataset.type || '').trim().toLowerCase()
      const r = (e.dataset.name || '').trim().toLowerCase(),
        o = (e.dataset.venue || '').trim().toLowerCase(),
        l = '' === t || (e.dataset.city || '').trim() === t,
        c = '' === n || (e.dataset.type || '').trim() === n,
        d = 0 === i.length || i.some((e) => r.includes(e) || a.includes(e) || o.includes(e))
      l && c && d ? s.push(e) : (e.classList.add('hide-event'), e.classList.remove('show-event'))
    })
    const p = s.length,
      y = Math.ceil(p / 4)
    var h
    ;(e &&
      ((h = p),
      clearTimeout(E),
      (E = setTimeout(() => {
        C.textContent = 0 === h ? 'No events match.' : `${h} event${1 === h ? '' : 's'} found.`
      }, 600))),
      0 === p
        ? (m && (m.style.display = 'none'), u && (u.style.display = 'none'), v && (v.style.display = 'block'))
        : (v && (v.style.display = 'none'),
          m && (m.style.display = 'block'),
          u && (u.style.display = 'block'),
          u && (u.disabled = 1 === w),
          m && (m.disabled = w >= y),
          s.forEach((e, t) => {
            t >= 4 * (w - 1) && t < 4 * w
              ? (e.classList.add('show-event'), e.classList.remove('hide-event'))
              : (e.classList.add('hide-event'), e.classList.remove('show-event'))
          })))
  }
  ;(C.setAttribute('role', 'status'),
    C.setAttribute('aria-live', 'polite'),
    (C.style.cssText =
      'position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0'),
    e.appendChild(C),
    l &&
      l.addEventListener('change', () => {
        ;((w = 1), S(!0))
      }),
    c &&
      c.addEventListener('change', () => {
        ;((w = 1), S(!0))
      }),
    d &&
      d.addEventListener('input', () => {
        ;((w = 1), S(!0))
      }),
    m &&
      m.addEventListener('click', () => {
        ;(w++, S())
      }),
    u &&
      u.addEventListener('click', () => {
        ;(w--, S())
      }),
    window.__walkRunButtonBound ||
      ((window.__walkRunButtonBound = !0),
      document.addEventListener('click', (e) => {
        const t = e.target.closest('.button')
        if (!t) return
        const n = t.querySelector('a.item-link[href^="#"]')
        if (!n) return
        const a = n.getAttribute('href') || ''
        if ('#events' !== a) return
        e.preventDefault()
        const r = document.querySelector(a)
        ;(r?.scrollIntoView({ behavior: 'smooth', block: 'start' }), d && ((d.value = 'walk/run'), (w = 1), S()))
      })),
    S())
}
function t(e, t, n) {
  if (e) {
    e.innerHTML = ''
    const a = document.createElement('option')
    ;((a.value = ''),
      (a.textContent = n || 'All'),
      e.appendChild(a),
      t.forEach((t) => {
        const n = document.createElement('option')
        ;((n.value = t), (n.textContent = t), e.appendChild(n))
      }))
  }
}
export { e as default }
