// Small accessibility helpers shared by components.

export const VISUALLY_HIDDEN =
  'position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0'

/**
 * Charts are drawn on a canvas, which screen readers can't read. This adds a
 * visually hidden text version of the chart right after it and hides the
 * canvas from assistive tech, so the numbers (and any slice links) are
 * reachable by keyboard and screen reader.
 *
 * @param {HTMLElement} el chart container
 * @param {string} title short description, e.g. "Chart"
 * @param {{label: string, value: number|string, url?: string}[]} rows
 * @param {string} [unit] appended to each value, '%' by default
 */
export function describeChart(el, title, rows, unit = '%') {
  if (!el || !rows || !rows.length) return
  const existing = el.nextElementSibling
  if (existing && existing.dataset && existing.dataset.chartText === 'true') existing.remove()

  const wrap = document.createElement('div')
  wrap.dataset.chartText = 'true'
  wrap.style.cssText = VISUALLY_HIDDEN

  if (title) {
    const p = document.createElement('p')
    p.textContent = title
    wrap.appendChild(p)
  }

  const list = document.createElement('ul')
  rows.forEach((row) => {
    const li = document.createElement('li')
    // Some labels already include the number (e.g. "47% include ...")
    const label = String(row.label)
    const text = label.includes(String(row.value)) ? label : label + ': ' + row.value + unit
    if (row.url) {
      const a = document.createElement('a')
      a.href = row.url
      a.textContent = text
      li.appendChild(a)
    } else {
      li.textContent = text
    }
    list.appendChild(li)
  })
  wrap.appendChild(list)

  el.setAttribute('aria-hidden', 'true')
  el.insertAdjacentElement('afterend', wrap)
}

const LABEL_MAX = 120

function visibleText(el) {
  if (!el) return ''
  const copy = el.cloneNode(true)
  copy.querySelectorAll('.w-condition-invisible, script, style, svg, [aria-hidden="true"]').forEach((n) => n.remove())
  // Join text nodes with spaces so separate blocks don't run together ("home.Learn more").
  const parts = []
  const walker = document.createTreeWalker(copy, NodeFilter.SHOW_TEXT)
  while (walker.nextNode()) parts.push(walker.currentNode.nodeValue)
  return parts
    .join(' ')
    .replace(/\s+/g, ' ')
    .replace(/\s+([.,!?;:])/g, '$1')
    .trim()
}

function hasName(link) {
  if ((link.getAttribute('aria-label') || '').trim()) return true
  if (link.getAttribute('aria-labelledby') || (link.getAttribute('title') || '').trim()) return true
  if (link.textContent.trim()) return true
  return [...link.querySelectorAll('img')].some((img) => (img.getAttribute('alt') || '').trim())
}

/**
 * Webflow's Button component and many cards use an empty `a.item-link` laid over
 * the whole element as the clickable area. It has no text, so screen readers
 * announce "link" with no name. This names each one after what it covers.
 * - Inside a real <button> (footer signup, Donate) an empty placeholder link
 *   (href="#") is invalid HTML and an extra tab stop, so it is removed.
 * - Inside a div-based button or text link, it takes the button's text.
 *   On a form submit button (Join Us) it also gets role="button".
 * - On a card, it takes the card's visible heading, or else the card's text,
 *   shortened. Text hidden by Webflow conditions is skipped.
 */
export function fixUnnamedLinks(root = document) {
  root.querySelectorAll('a.item-link').forEach((link) => {
    if (hasName(link)) return
    const href = link.getAttribute('href')
    if (link.closest('button')) {
      if (href === '#' || href === null || href === '') link.remove()
      return
    }
    const parent = link.parentElement
    if (!parent) return
    const button = link.closest('.button, .button_text-link')
    let label
    if (button) {
      label = visibleText(button.querySelector('.button_text') || button)
    } else {
      const heading = [...parent.querySelectorAll('h1, h2, h3, h4, h5, h6, [class*="heading"]')].find(
        (h) => !h.closest('.w-condition-invisible') && visibleText(h)
      )
      label = visibleText(heading || parent)
    }
    if (!label) return
    if (label.length > LABEL_MAX) label = label.slice(0, LABEL_MAX).replace(/\s+\S*$/, '') + '…'
    link.setAttribute('aria-label', label)
    if (button?.matches('[data-form="submit-btn"]')) link.setAttribute('role', 'button')
  })
}
