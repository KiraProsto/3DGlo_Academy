import { animate } from '../helpers';

const modal = () => {
  const modal = document.querySelector('.popup');
  const buttons = document.querySelectorAll('.popup-btn');
  const popupContent = modal.querySelector('.popup-content');
  let cancelAnimation;

  const stopAnimation = () => {
    cancelAnimation?.();
    cancelAnimation = undefined;
    popupContent.style.opacity = '';
    popupContent.style.translate = '';
  };

  const openModal = () => {
    stopAnimation();
    modal.style.display = 'block';

    if (window.innerWidth < 768 || window.screen.width < 768) return;

    popupContent.style.opacity = '0';
    popupContent.style.translate = '0 -30px';

    cancelAnimation = animate({
      duration: 300,
      timing(timeFraction) {
        return timeFraction;
      },
      draw(progress) {
        popupContent.style.opacity = String(progress);
        popupContent.style.translate = `0 ${-30 * (1 - progress)}px`;

        if (progress === 1) stopAnimation();
      },
    });
  };

  buttons.forEach((btn) => {
    btn.addEventListener('click', openModal);
  });

  modal.addEventListener('click', (e) => {
    if (
      !e.target.closest('.popup-content') ||
      e.target.classList.contains('popup-close')
    ) {
      stopAnimation();
      modal.style.display = 'none';
    }
  });
};

export default modal;
