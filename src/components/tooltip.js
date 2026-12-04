import tippy from 'tippy.js'
import 'tippy.js/dist/tippy.css'

/**
 * @param {HTMLElement} component
 */
export default function (component) {
  if (!component || !(component instanceof HTMLElement)) return

  const toggleTooltip = component.dataset.toggle || 'false'
  if (toggleTooltip != 'true') {
    console.log('glossary-tooltip: disabled on this page')
    return
  }

  const mainRoot = document.querySelector('.main-wrapper')
  if (!mainRoot) {
    console.log('glossary-tooltip: no .main-wrapper found')
    return
  }

  const dynItems = component.querySelectorAll('.w-dyn-item')
  if (!dynItems.length) return

  // BUILD GLOSSARY MAP
  const glossaryMap = {}
  dynItems.forEach((item) => {
    const name = (item.dataset.name || '').toLowerCase().trim()
    const defEl = item.querySelector('p')
    if (!name || !defEl) return
    const url = `/glossaries/${item.dataset.url || ''}`.trim()

    glossaryMap[name] = {
      definition: defEl.textContent,
      url,
    }
  })

  const terms = Object.keys(glossaryMap)
    .map((t) => t.trim())
    .sort((a, b) => b.length - a.length)

  if (!terms.length) {
    console.log('glossary-tooltip: no glossary terms found')
    return
  }

  // escape regex characters
  const patterns = terms.map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))

  const masterRegex = new RegExp(`\\b(?:${patterns.join('|')})\\b`, 'gi')
  const testRegex = new RegExp(`\\b(?:${patterns.join('|')})\\b`, 'i')

  // GLOBAL ONE-TIME WRAP TRACKER
  const wrappedGlobal = new Set()
  const wrappedList = []

  // COLLECT ONLY TEXT NODES WITHIN .main-wrapper p
  const containerSelector = '.main-wrapper p'
  const containers = mainRoot.querySelectorAll(containerSelector)

  const textNodes = []

  containers.forEach((container) => {
    // skip paragraphs inside <a> or <button>, or if .no-tooltip class is present.
    if (container.closest('a,button,.no-tooltip')) return

    const walker = document.createTreeWalker(container, NodeFilter.SHOW_TEXT)

    while (walker.nextNode()) {
      const tn = walker.currentNode

      if (!tn.nodeValue || !tn.nodeValue.trim()) continue
      if (tn.parentElement.closest('a,button,[data-tooltip]')) continue

      textNodes.push(tn)
    }
  })

  // PROCESS TEXT NODES IN ORDER
  // Build the wrapped terms as DOM nodes. The page text is never parsed as
  // HTML, so text such as "a < b" or a CMS value containing markup stays text.
  textNodes.forEach((node) => {
    const original = node.nodeValue

    if (!testRegex.test(original)) return

    const frag = document.createDocumentFragment()
    let last = 0
    let changed = false
    let match

    masterRegex.lastIndex = 0
    while ((match = masterRegex.exec(original))) {
      const key = match[0].toLowerCase()
      if (wrappedGlobal.has(key) || !glossaryMap[key]) continue

      wrappedGlobal.add(key)
      wrappedList.push(key)

      if (match.index > last) frag.appendChild(document.createTextNode(original.slice(last, match.index)))

      const span = document.createElement('span')
      span.setAttribute('data-tooltip', '')
      span.dataset.definition = glossaryMap[key].definition
      span.dataset.url = glossaryMap[key].url
      span.textContent = match[0]
      frag.appendChild(span)

      last = match.index + match[0].length
      changed = true
    }

    if (changed) {
      if (last < original.length) frag.appendChild(document.createTextNode(original.slice(last)))
      node.parentNode.replaceChild(frag, node)
    }
  })

  if (wrappedList.length) {
    console.log(`glossary-tooltip: wrapped terms → ${Array.from(new Set(wrappedList)).join(', ')}`)
  } else {
    console.log('glossary-tooltip: no new terms wrapped')
  }

  // INIT TIPPY FOR ALL TOOLTIP NODES
  const tooltipNodes = mainRoot.querySelectorAll('[data-tooltip]')

  // Tooltip content is built as DOM nodes so the definition is shown as text.
  function buildContent(definition) {
    const box = document.createElement('div')

    const def = document.createElement('span')
    def.style.fontWeight = '400'
    def.textContent = definition || ''
    box.appendChild(def)

    const link = document.createElement('a')
    link.className = 'tooltip_link'
    link.href = '/glossary'
    link.textContent = 'View full glossary '
    const svgNS = 'http://www.w3.org/2000/svg'
    const svg = document.createElementNS(svgNS, 'svg')
    svg.setAttribute('width', '100%')
    svg.setAttribute('height', '100%')
    svg.setAttribute('viewBox', '0 0 24 24')
    svg.setAttribute('fill', 'none')
    svg.setAttribute('aria-hidden', 'true')
    svg.setAttribute('focusable', 'false')
    const path = document.createElementNS(svgNS, 'path')
    path.setAttribute(
      'd',
      'M16.0037 9.41421L7.39712 18.0208L5.98291 16.6066L14.5895 8H7.00373V6H18.0037V17H16.0037V9.41421Z'
    )
    path.setAttribute('fill', 'currentColor')
    svg.appendChild(path)
    link.appendChild(svg)
    // Kept inside the definition span so it keeps the same 400 weight as before
    def.appendChild(link)

    return box
  }

  tooltipNodes.forEach((el) => {
    if (el._tippy) return // prevent duplicate init

    // Keyboard users can reach the term with Tab; the definition is read out
    // as its description.
    if (!el.hasAttribute('tabindex')) el.setAttribute('tabindex', '0')

    tippy(el, {
      content: buildContent(el.dataset.definition),
      interactive: true,
      placement: 'auto',
      theme: 'glossary',
      delay: [0, 0],
      trigger: 'mouseenter focus',
      aria: { content: 'describedby', expanded: false },
    })

    // Escape closes the tooltip (WCAG 1.4.13)
    el.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && el._tippy) el._tippy.hide()
    })
  })
}
