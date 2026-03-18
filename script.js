const paddingItems = document.querySelectorAll(".padding-inline");

function addPadding() {
    paddingItems.forEach(item => {
        const fitsInViewport = item.clientWidth === document.documentElement.clientWidth;
        if (fitsInViewport) {
            item.style.paddingInline = "1rem";
        } else {
            item.style.paddingInline = "0px"; 
        }
    });
}

window.addEventListener("load", addPadding);
window.addEventListener("resize", addPadding);

const iconMenu = document.querySelector(".icon-menu");

iconMenu.addEventListener("click", (e) => {
    document.documentElement.classList.toggle("open-menu");
})

const swiper = new Swiper('.swiper-container', {
    loop: false,
    slidesPerView: "auto",
    watchOverflow: true,
    slidesOffsetAfter: 0,
    breakpoints: {
        320: {
            spaceBetween: 10,
            slidesPerGroup: 1,
          }, 
          480: {
            slidesPerGroup: 1,
            spaceBetween: 15,
          },
          1267: {
            spaceBetween: 24,
          }
    },
    
    navigation: {
      nextEl: '.swiper-button-next',
      prevEl: '.swiper-button-prev',
    },
  
});

