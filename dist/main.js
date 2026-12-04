function t(t) {
  return t && t.__esModule && Object.prototype.hasOwnProperty.call(t, 'default') ? t.default : t
}
var o,
  e = {}
var n = t(
  (function () {
    if (o) return e
    o = 1
    const t = [
        { selector: "[data-component='global-glossary']", importFn: () => import('./tooltip-DtDlkxYF.js') },
        { selector: "[data-component='events']", importFn: () => import('./events-B16NMBiV.js') },
        { selector: "[data-component='centers-coe']", importFn: () => import('./centers-coe-NY34ZMFG.js') },
        { selector: "[data-component='centers-all']", importFn: () => import('./centers-all-C6TdVQOb.js') },
        { selector: "[data-component='donation-form']", importFn: () => import('./donation-Dgswozp7.js') },
        { selector: "[data-component='join-us-form']", importFn: () => import('./join-us-CPERdnWV.js') },
        { selector: "[data-component='helpline-form']", importFn: () => import('./helpline-BT-UZUqw.js') },
        { selector: "[data-component='phone-buddy-form']", importFn: () => import('./phone-buddy-DeKbAgjk.js') },
        {
          selector: "[data-component='volunteer-phone-buddy-form']",
          importFn: () => import('./volunteer-phone-buddy-Dl3XOsut.js'),
        },
        { selector: "[data-component='including-form']", importFn: () => import('./including-DdymDglb.js') },
        {
          selector: "[data-component='mind-over-matter-form']",
          importFn: () => import('./mind-over-matter-BeV5RDow.js'),
        },
        {
          selector: "[data-component='share-your-story-form']",
          importFn: () => import('./share-your-story-87Dpb6fg.js'),
        },
        {
          selector: "[data-component='support-group-interest']",
          importFn: () => import('./support-group-interest-BXVjn5xf.js'),
        },
        { selector: "[data-component='email-subscribe']", importFn: () => import('./email-subscribe-B9FMsyig.js') },
        { selector: "[data-component='graphics-bars']", importFn: () => import('./graphics-bars-Dx0YDnVQ.js') },
        { selector: "[data-component='graphics-pies']", importFn: () => import('./graphics-pies-Dx9XXAVN.js') },
        { selector: "[data-component='state-graphics']", importFn: () => import('./state-graphics-oOdhQIgZ.js') },
        { selector: "[data-component='breadcrumbs']", importFn: () => import('./breadcrumbs-DjFMnLCI.js') },
        {
          selector: "[data-component='smoking-calculator']",
          importFn: () => import('./smoking-calculator-D-g02swA.js'),
        },
        { selector: "[data-component='button-fixed']", importFn: () => import('./button-fixed-_Fyc2OYq.js') },
        { selector: "[data-component='tabs']", importFn: () => import('./tabs-CG8N3_ob.js') },
        { selector: "[data-component='youtube-feed']", importFn: () => import('./youtube-feed-B5LBuYgo.js') },
        {
          selector: "[data-component='testimonial-slider']",
          importFn: () => import('./testimonial-slider-BNVdxBuv.js'),
        },
        { selector: "[data-component='state-map']", importFn: () => import('./state-map-DUQIaF8j.js') },
        { selector: "[data-component='toc']", importFn: () => import('./table-of-contents-mURcHmuO.js') },
        { selector: "[data-component='social-share']", importFn: () => import('./social-share-oJLGZaNO.js') },
      ],
      n = new Set([
        "[data-component='donation-form']",
        "[data-component='join-us-form']",
        "[data-component='helpline-form']",
        "[data-component='phone-buddy-form']",
        "[data-component='volunteer-phone-buddy-form']",
        "[data-component='including-form']",
        "[data-component='mind-over-matter-form']",
        "[data-component='share-your-story-form']",
        "[data-component='support-group-interest']",
        "[data-component='email-subscribe']",
        "[data-component='graphics-bars']",
        "[data-component='graphics-pies']",
        "[data-component='state-graphics']",
        "[data-component='breadcrumbs']",
        "[data-component='smoking-calculator']",
        "[data-component='button-fixed']",
        "[data-component='tabs']",
      ]),
      a = new Set(["[data-component='global-glossary']"])
    async function r(t, o, e) {
      try {
        await o(e)
      } catch (t) {}
    }
    async function m({ selector: t, importFn: o }) {
      const e = document.querySelectorAll(t)
      if (0 === e.length) return
      let m
      try {
        m = await o()
      } catch (t) {
        return
      }
      'function' == typeof m.default &&
        (a.has(t)
          ? await r(0, m.default, e[0])
          : n.has(t)
            ? await r(0, m.default, e.length > 1 ? e : e[0])
            : await Promise.all(Array.from(e, (t) => r(0, m.default, t))))
    }
    return (
      (async () => {
        try {
          const t = await import('./global-M7LxuyN4.js')
          'function' == typeof t.default && t.default()
        } catch (t) {}
        await Promise.all(t.map(m))
      })(),
      e
    )
  })()
)
export { n as default }
