import Swiper from 'swiper'
import { Navigation, Autoplay, A11y, Keyboard } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/a11y'

export default function (component) {
  const root = component.closest('.testimonials_component') || document
  const nextArrow = root.querySelector('[data-slider-arrow="next"]')
  const prevArrow = root.querySelector('[data-slider-arrow="prev"]')

  if (!nextArrow || !prevArrow) return

  new Swiper(component, {
    modules: [Navigation, Autoplay, A11y, Keyboard],
    loop: true,

    slidesPerView: 1.1,
    spaceBetween: 24,

    // Arrows become labelled buttons, slides get a role and position, and the
    // arrow keys move the slider when it is in view.
    a11y: {
      prevSlideMessage: 'Previous testimonial',
      nextSlideMessage: 'Next testimonial',
    },
    keyboard: { enabled: true, onlyInViewport: true },

    navigation: {
      nextEl: nextArrow,
      prevEl: prevArrow,
    },

    breakpoints: {
      768: {
        slidesPerView: 2.1,
        spaceBetween: 48,

        autoplay: {
          delay: 6000,
          disableOnInteraction: false,
        },
      },
    },
  })
}
