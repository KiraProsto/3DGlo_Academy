function menu() {
  const menuBtn = document.querySelector('.menu');
  const menuPanel = document.querySelector('menu');

  menuBtn.addEventListener('click', () => {
    menuPanel.classList.toggle('active-menu');
  });

  document.addEventListener('click', (event) => {
    if (event.target.closest('menu .close-btn')) {
      event.preventDefault();
      menuPanel.classList.remove('active-menu');
      return;
    }

    const link = event.target.closest(
      'menu ul a[href^="#"], main a[href="#service-block"]',
    );

    if (!link) return;

    menuPanel.classList.remove('active-menu');

    const target = document.getElementById(link.hash.slice(1));

    if (target) {
      event.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
}

export default menu;
