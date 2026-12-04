export default function (component) {
  const heading = component.querySelector('.content28_sidebar-heading')
  const content = component.querySelector('.content28_link-content')
  const icon = component.querySelector('.content28_accordion-icon')
  if (!heading || !content) return

  // Same breakpoint as before (991px and below), but only acted on when it is
  // crossed rather than on every resize event.
  const mobileQuery = window.matchMedia('(max-width: 991px)')
  let isBound = false

  if (!content.id) content.id = 'toc-content-' + Math.random().toString(36).slice(2, 8)

  function setIcon(value) {
    if (icon) icon.style.transform = value
  }

  function openAccordion() {
    content.classList.add('is-open')
    content.style.maxHeight = content.scrollHeight + 'px'
    setIcon('rotate(0deg)')
    heading.classList.add('is-open')
    heading.setAttribute('aria-expanded', 'true')
  }

  function closeAccordion() {
    content.style.maxHeight = content.scrollHeight + 'px'

    requestAnimationFrame(() => {
      content.style.maxHeight = '0px'
      content.classList.remove('is-open')
    })

    setIcon('rotate(180deg)')
    heading.classList.remove('is-open')
    heading.setAttribute('aria-expanded', 'false')
  }

  function toggleAccordion(e) {
    e.stopPropagation()

    if (content.classList.contains('is-open')) {
      closeAccordion()
    } else {
      openAccordion()
    }
  }

  function handleKeydown(e) {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      toggleAccordion(e)
    } else if (e.key === 'Escape' && content.classList.contains('is-open')) {
      closeAccordion()
    }
  }

  function handleOutsideClick(e) {
    if (content.classList.contains('is-open') && !content.contains(e.target) && !heading.contains(e.target)) {
      closeAccordion()
    }
  }

  function bindEvents() {
    if (!isBound) {
      heading.addEventListener('click', toggleAccordion)
      heading.addEventListener('keydown', handleKeydown)
      document.addEventListener('click', handleOutsideClick)

      // On mobile the heading works as a button that shows and hides the links
      heading.setAttribute('role', 'button')
      heading.setAttribute('tabindex', '0')
      heading.setAttribute('aria-controls', content.id)
      heading.setAttribute('aria-expanded', content.classList.contains('is-open') ? 'true' : 'false')
      isBound = true
    }
  }

  function unbindEvents() {
    if (isBound) {
      heading.removeEventListener('click', toggleAccordion)
      heading.removeEventListener('keydown', handleKeydown)
      document.removeEventListener('click', handleOutsideClick)
      ;['role', 'tabindex', 'aria-controls', 'aria-expanded'].forEach((a) => heading.removeAttribute(a))
      isBound = false

      // Reset everything for desktop
      content.style.maxHeight = ''
      setIcon('')
      content.classList.remove('is-open')
      heading.classList.remove('is-open')
    }
  }

  function applyMode() {
    if (mobileQuery.matches) {
      bindEvents()
    } else {
      unbindEvents()
    }
  }

  applyMode()
  if (mobileQuery.addEventListener) mobileQuery.addEventListener('change', applyMode)
  else if (mobileQuery.addListener) mobileQuery.addListener(applyMode)
}
