function menu() {
  const menuBtn = document.querySelector('.menu');
  const menu = document.querySelector('menu');
  const closeBtn = menu.querySelector('.close-btn');
  const scrollLinks = document.querySelectorAll(
    'menu ul a[href^="#"], main a[href="#service-block"]',
  );

  menuBtn.addEventListener('click', () => {
    menu.classList.toggle('active-menu');
  });

  closeBtn.addEventListener('click', (event) => {
    event.preventDefault();
    menu.classList.remove('active-menu');
  });

  scrollLinks.forEach((link) => {
    link.addEventListener('click', (event) => {
      const targetId = link.hash.slice(1);
      const target = document.getElementById(targetId);

      if (!target) return;

      event.preventDefault();
      menu.classList.remove('active-menu');
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });
}

export default menu;
