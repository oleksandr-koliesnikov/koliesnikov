var swiper = new Swiper('.swiper-container', {
  slidesPerView: 1,
  spaceBetween: 30,
  centeredSlides: true,
  loop: true,
  slideToClickedSlide: true,
  effect: 'coverflow',
  coverflowEffect: {
    rotate: 0,
    stretch: 50,
    depth: 100,
    modifier: 1,
    slideShadows: false,
  },
  breakpoints: {
    640: {
      slidesPerView: 1,
    },
  },
});