import { removeEmptyButtonLinks } from './utils/a11y.js'

// Define components with their selectors and import functions
const components = [
  {
    selector: "[data-component='global-glossary']",
    importFn: () => import('./components/tooltip.js'),
  },
  {
    selector: "[data-component='events']",
    importFn: () => import('./components/events.js'),
  },
  {
    selector: "[data-component='centers-coe']",
    importFn: () => import('./components/centers-coe.js'),
  },
  {
    selector: "[data-component='centers-all']",
    importFn: () => import('./components/centers-all.js'),
  },
  {
    selector: "[data-component='donation-form']",
    importFn: () => import('./components/forms/donation.js'),
  },
  {
    selector: "[data-component='join-us-form']",
    importFn: () => import('./components/forms/join-us.js'),
  },
  {
    selector: "[data-component='helpline-form']",
    importFn: () => import('./components/forms/helpline.js'),
  },
  {
    selector: "[data-component='phone-buddy-form']",
    importFn: () => import('./components/forms/phone-buddy.js'),
  },
  {
    selector: "[data-component='volunteer-phone-buddy-form']",
    importFn: () => import('./components/forms/volunteer-phone-buddy.js'),
  },
  {
    selector: "[data-component='including-form']",
    importFn: () => import('./components/forms/including.js'),
  },
  {
    selector: "[data-component='mind-over-matter-form']",
    importFn: () => import('./components/forms/mind-over-matter.js'),
  },
  {
    selector: "[data-component='share-your-story-form']",
    importFn: () => import('./components/forms/share-your-story.js'),
  },
  {
    selector: "[data-component='support-group-interest']",
    importFn: () => import('./components/forms/support-group-interest.js'),
  },
  {
    selector: "[data-component='email-subscribe']",
    importFn: () => import('./components/forms/email-subscribe.js'),
  },
  {
    selector: "[data-component='graphics-bars']",
    importFn: () => import('./components/graphics/graphics-bars.js'),
  },
  {
    selector: "[data-component='graphics-pies']",
    importFn: () => import('./components/graphics/graphics-pies.js'),
  },
  {
    selector: "[data-component='state-graphics']",
    importFn: () => import('./components/graphics/state-graphics.js'),
  },
  {
    selector: "[data-component='breadcrumbs']",
    importFn: () => import('./components/breadcrumbs.js'),
  },
  {
    selector: "[data-component='smoking-calculator']",
    importFn: () => import('./components/smoking-calculator.js'),
  },
  {
    selector: "[data-component='button-fixed']",
    importFn: () => import('./components/button-fixed.js'),
  },
  {
    selector: "[data-component='tabs']",
    importFn: () => import('./components/tabs.js'),
  },
  {
    selector: "[data-component='youtube-feed']",
    importFn: () => import('./components/youtube-feed.js'),
  },
  {
    selector: "[data-component='testimonial-slider']",
    importFn: () => import('./components/testimonial-slider.js'),
  },
  {
    selector: "[data-component='state-map']",
    importFn: () => import('./components/state-map/state-map.js'),
  },
  {
    selector: "[data-component='toc']",
    importFn: () => import('./components/table-of-contents.js'),
  },
  {
    selector: "[data-component='social-share']",
    importFn: () => import('./components/social-share.js'),
  },
  // Add more components here
]

// Modules that look up their own elements across the whole page (or already accept a NodeList)
// are called once, exactly as before. Every other module expects a single element, so it is
// called once per matching element; before, two matches on one page passed a NodeList and the
// module silently did nothing or threw.
const PAGE_SCOPED = new Set([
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
])

// The glossary scans the whole page, so it must run once; extra glossary blocks are ignored.
const FIRST_ONLY = new Set(["[data-component='global-glossary']"])

async function runSafely(selector, fn, arg) {
  try {
    await fn(arg)
  } catch (error) {
    console.error(`Failed to initialize ${selector}:`, error)
  }
}

async function loadComponent({ selector, importFn }) {
  const elements = document.querySelectorAll(selector)
  if (elements.length === 0) return

  let module
  try {
    module = await importFn()
  } catch (error) {
    console.error(`Failed to load ${selector}:`, error)
    return
  }

  if (typeof module.default !== 'function') {
    console.warn(`No valid default function found for ${selector}`)
    return
  }

  if (FIRST_ONLY.has(selector)) {
    await runSafely(selector, module.default, elements[0])
    return
  }

  if (PAGE_SCOPED.has(selector)) {
    await runSafely(selector, module.default, elements.length > 1 ? elements : elements[0])
    return
  }

  // One element's failure must not stop the others from initializing.
  await Promise.all(Array.from(elements, (el) => runSafely(selector, module.default, el)))
}

;(async () => {
  try {
    removeEmptyButtonLinks()
  } catch (error) {
    console.error('Failed to clean up button links:', error)
  }
  try {
    const module = await import('./components/global.js')
    if (typeof module.default === 'function') {
      console.log(`Loading global function`)
      module.default()
    } else {
      console.warn(`No valid default function found in global.js`)
    }
  } catch (error) {
    console.error(`Failed to load global function:`, error)
  }
  await Promise.all(components.map(loadComponent))
})()
