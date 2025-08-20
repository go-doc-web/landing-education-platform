const btnBannerClose = document.getElementById('banner-icon-close');
const bannerEl = document.querySelector('.banner');
// remove banner
btnBannerClose.addEventListener('click', () => {
  bannerEl.classList.add('is-hidden');
});
