function toggleMenu() {
  const menuPanel = document.querySelector('menu');

  document.addEventListener('click', (event) => {
    const clickedElement = event.target;

    if (clickedElement.closest('.menu')) {
      menuPanel.classList.toggle('active-menu');
      return;
    }

    if (clickedElement.closest('menu .close-btn')) {
      event.preventDefault();
      menuPanel.classList.remove('active-menu');
      return;
    }

    if (!clickedElement.closest('menu')) {
      menuPanel.classList.remove('active-menu');
    }

    const link = clickedElement.closest(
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

export default toggleMenu;
