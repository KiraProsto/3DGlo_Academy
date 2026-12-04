const validateInputs = () => {
  const rules = [
    ['.calc-block input.calc-item', /\D/g],
    ['form[name="user_form"] input[type="text"]', /[^\p{Script=Cyrillic} -]/gu],
    ['form[name="user_form"] input[type="email"]', /[^a-z0-9@_.!~*'-]/gi],
    ['form[name="user_form"] input[type="tel"]', /[^\d()-]/g],
  ];

  rules.forEach(([selector, forbiddenCharacters]) => {
    document.querySelectorAll(selector).forEach((input) => {
      input.addEventListener('blur', () => {
        const cleanedValue = input.value
          .replace(forbiddenCharacters, '')
          .replace(/[ -]{2,}/g, (separators) => separators.includes('-') ? '-' : ' ')
          .replace(/^[ -]+|[ -]+$/g, '');

        input.value = input.type === 'text'
          ? cleanedValue.toLowerCase().replace(/(^|[ -])\p{L}/gu, (start) => start.toUpperCase())
          : cleanedValue;
      });
    });
  });
};

export default validateInputs;
