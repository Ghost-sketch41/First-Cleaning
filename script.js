const swiper = new Swiper('.swiper-about', {
  direction: 'horizontal',
  loop: true,
  slidesPerView: 3,
  spaceBetween: 20,
  autoplay: { delay: 3000 },

  pagination: {
    el: '.swiper-pagination',
  }
});


const swiper1 = new Swiper('.swiper-feature', {
  direction: 'horizontal',
  loop: true,
  slidesPerView: 3,
  spaceBetween: 30,
  autoplay: { delay: 3000 }
});


const swiper2 = new Swiper('.swiper-reviews', {
  direction: 'horizontal',
  loop: true,
  slidesPerView: 2,
  spaceBetween: 20,
  autoplay: { delay: 3000 },

  pagination: {
    el: '.swiper-pagination',
  }
});


const swiper3 = new Swiper('.swiper-brand', {
  direction: 'horizontal',
  loop: true,
  slidesPerView: 4,
  spaceBetween: 10,
  autoplay: { delay: 3000 }
});