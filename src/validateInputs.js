const validateInputs = () => {
  const rules = [
    ['.calc-block input.calc-item', /\D/g],
    ['form[name="user_form"] input[type="text"][placeholder="Ваше сообщение"]', /[^\p{Script=Cyrillic} -]/gu],
    ['form[name="user_form"] input[type="email"]', /[^a-z0-9@_.!~*'-]/gi],
    ['form[name="user_form"] input[type="tel"]', /[^\d()-]/g],
  ];

  rules.forEach(([selector, forbiddenCharacters]) => {
    document.querySelectorAll(selector).forEach((input) => {
      input.addEventListener('input', () => {
        const filteredValue = input.value.replace(forbiddenCharacters, '');

        if (filteredValue !== input.value) {
          input.value = filteredValue;
        }
      });
    });
  });
};

export default validateInputs;
