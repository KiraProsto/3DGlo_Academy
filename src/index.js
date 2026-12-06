import timer from './moduls/timer';
import menu from './moduls/menu';
import modal from './moduls/modal';
import validateInputs from './moduls/validateInputs';
import tabs from './moduls/tabs';
import sliderCarousel from './moduls/sliderCarousel';
import slider from './moduls/slider';
import calc from './moduls/calc';
import sendForm from './moduls/sendForm';

import './form-status.css';

timer('04 december 2026');
menu();
modal();
validateInputs();
tabs();
sliderCarousel();

slider({
  sliderClass: 'portfolio-content',
  slideClass: 'portfolio-item',
  dotsContainerClass: 'portfolio-dots',
  prevClass: 'prev',
  nextClass: 'next',
  slideActiveClass: 'portfolio-item-active',
});

sendForm({
  formId: 'form1',
  someElem: [
    {
      type: 'block',
      id: 'total',
    },
  ],
});

sendForm({ formId: 'form2' });
sendForm({ formId: 'form3' });

calc(100);
