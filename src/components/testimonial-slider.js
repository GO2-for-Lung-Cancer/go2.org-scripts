import Swiper from 'swiper'
import { Navigation, Autoplay } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/navigation'

export default function (component) {
  const root = component.closest('.testimonials_component') || document
  const nextArrow = root.querySelector('[data-slider-arrow="next"]')
  const prevArrow = root.querySelector('[data-slider-arrow="prev"]')

  if (!nextArrow || !prevArrow) return

  new Swiper(component, {
    modules: [Navigation, Autoplay],
    loop: true,

    slidesPerView: 1.1,
    spaceBetween: 24,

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
