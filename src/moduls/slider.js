const slider = ({
  sliderClass,
  slideClass,
  dotsContainerClass,
  prevClass,
  nextClass,
  dotClass = 'dot',
  slideActiveClass = 'slide-active',
  dotActiveClass = 'dot-active',
} = {}) => {
  if (!sliderClass || !slideClass) return;

  const sliderBlock = document.getElementsByClassName(sliderClass)[0];
  if (!sliderBlock) return;

  const slides = Array.from(sliderBlock.getElementsByClassName(slideClass));
  if (!slides.length) return;

  const dotsContainer =
    sliderBlock.getElementsByClassName(dotsContainerClass)[0];
  if (!dotsContainer) return;

  const dots = slides.map((_, index) => {
    const dot = document.createElement('li');
    dot.classList.add(dotClass);

    if (index === 0) {
      dot.classList.add(dotActiveClass);
    }

    return dot;
  });

  dotsContainer.replaceChildren(...dots);
  slides[0].classList.add(slideActiveClass);

  let currentSlide = 0;
  let interval;

  const showSlide = (index) => {
    slides[currentSlide].classList.remove(slideActiveClass);
    dots[currentSlide].classList.remove(dotActiveClass);

    currentSlide = (index + slides.length) % slides.length;

    slides[currentSlide].classList.add(slideActiveClass);
    dots[currentSlide].classList.add(dotActiveClass);
  };

  const startSlide = () => {
    clearInterval(interval);
    interval = setInterval(() => showSlide(currentSlide + 1), 2000);
  };

  const controls = `.${dotClass}, .${prevClass}, .${nextClass}`;

  sliderBlock.addEventListener('click', (event) => {
    const control = event.target.closest(controls);
    if (!control || !sliderBlock.contains(control)) return;

    event.preventDefault();

    if (control.classList.contains(nextClass)) {
      showSlide(currentSlide + 1);
    } else if (control.classList.contains(prevClass)) {
      showSlide(currentSlide - 1);
    } else {
      const index = dots.indexOf(control);
      if (index !== -1) showSlide(index);
    }
  });

  sliderBlock.addEventListener(
    'mouseenter',
    (event) => {
      if (event.target.matches(controls)) clearInterval(interval);
    },
    true,
  );

  sliderBlock.addEventListener(
    'mouseleave',
    (event) => {
      if (event.target.matches(controls)) startSlide();
    },
    true,
  );

  startSlide();
};

export default slider;
