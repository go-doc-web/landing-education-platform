const btnBannerClose = document.getElementById('banner-icon-close');
const bannerEl = document.querySelector('.banner');
// remove banner
const removeBanner = () => {
  if (bannerEl) {
    bannerEl.classList.add('is-hidden');
  }
};
btnBannerClose.addEventListener('click', removeBanner);
