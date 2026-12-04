import { animate } from '../helpers';

const calc = (price = 100) => {
  const calcBlock = document.querySelector('.calc-block');
  const calcType = document.querySelector('.calc-type');
  const calcSquare = document.querySelector('.calc-square');
  const calcCount = document.querySelector('.calc-count');
  const calcDay = document.querySelector('.calc-day');
  const total = document.getElementById('total');

  let cancelAnimation;
  let lastTarget = 0;

  const animateTotal = (value) => {
    const target = Number.isFinite(value) ? Number(value.toFixed(2)) : 0;

    if (target === lastTarget) return;
    lastTarget = target;

    cancelAnimation?.();
    cancelAnimation = undefined;
    total.textContent = 0;

    if (target === 0) return;

    cancelAnimation = animate({
      duration: 500,
      timing(timeFraction) {
        return timeFraction;
      },
      draw(progress) {
        total.textContent =
          progress === 1 ? target : Math.trunc(target * progress);
      },
    });
  };

  const countCalc = () => {
    const calcTypeValue = +calcType.options[calcType.selectedIndex].value;
    const calcSquareValue = calcSquare.value;

    let totalValue = 0;
    let calcCountValue = 1;
    let calcDayValue = 1;

    if (calcCount.value > 1) {
      calcCountValue += +calcCount.value / 10;
    }

    if (calcDay.value && calcDay.value < 5) {
      calcDayValue = 2;
    } else if (calcDay.value && calcDay.value < 10) {
      calcDayValue = 1.5;
    }

    if (calcType.value && calcSquare.value) {
      totalValue =
        price * calcTypeValue * calcSquareValue * calcCountValue * calcDayValue;
    } else {
      totalValue = 0;
    }

    animateTotal(totalValue);
  };

  const handleChange = (event) => {
    if (
      event.target === calcType ||
      event.target === calcSquare ||
      event.target === calcCount ||
      event.target === calcDay
    ) {
      countCalc();
    }
  };

  calcBlock.addEventListener('input', handleChange);
  calcBlock.addEventListener('focusout', handleChange);
};

export default calc;
