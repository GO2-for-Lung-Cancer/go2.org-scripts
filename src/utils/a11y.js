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

/**
 * Webflow's Button component always renders an `a.item-link` inside the button,
 * and when no link is set it is empty: no text, an empty label and href="#".
 * Screen readers announce it as an unnamed link.
 * - Inside a real <button> (footer signup, Donate) the link is also invalid HTML
 *   and an extra tab stop, and the <button> already does the job, so it is removed.
 * - Inside a div-based button (the Join Us submit) the link is the only thing a
 *   keyboard can reach, so it is kept and named after the button's text. On a form
 *   submit button it is also given role="button".
 */
export function fixEmptyButtonLinks(root = document) {
  root.querySelectorAll('a.item-link').forEach((link) => {
    const href = link.getAttribute('href')
    if (!(href === '#' || href === null || href === '')) return
    if ((link.getAttribute('aria-label') || '').trim() || link.textContent.trim()) return
    if (link.closest('button')) {
      link.remove()
      return
    }
    const button = link.closest('.button')
    const text = button?.querySelector('.button_text')?.textContent.trim()
    if (!text) return
    link.setAttribute('aria-label', text)
    if (button.matches('[data-form="submit-btn"]')) link.setAttribute('role', 'button')
  })
}
