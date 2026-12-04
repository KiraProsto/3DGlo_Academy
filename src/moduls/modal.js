const modal = () => {
  const modal = document.querySelector('.popup');
  const buttons = document.querySelectorAll('.popup-btn');
  const popupContent = modal.querySelector('.popup-content');

  let frameId = null;

  const stopAnimation = () => {
    if (frameId !== null) {
      cancelAnimationFrame(frameId);
      frameId = null;
    }

    popupContent.style.opacity = '';
    popupContent.style.translate = '';
  };

  const openModal = () => {
    stopAnimation();
    modal.style.display = 'block';

    if (window.innerWidth < 768 || window.screen.width < 768) {
      return;
    }

    const duration = 300;
    let startTime;

    popupContent.style.opacity = '0';
    popupContent.style.translate = '0 -30px';

    const animate = (time) => {
      if (startTime === undefined) {
        startTime = time;
      }

      const progress = Math.min((time - startTime) / duration, 1);

      popupContent.style.opacity = String(progress);
      popupContent.style.translate = `0 ${-30 * (1 - progress)}px`;

      if (progress < 1) {
        frameId = requestAnimationFrame(animate);
      } else {
        frameId = null;
        stopAnimation();
      }
    };

    frameId = requestAnimationFrame(animate);
  };

  buttons.forEach((btn) => {
    btn.addEventListener('click', openModal);
  });

  modal.addEventListener('click', (e) => {
    if (
      !e.target.closest('.popup-content') ||
      e.target.classList.contains('popup-close')
    ) {
      modal.style.display = 'none';
    }
  });
};

export default modal;
