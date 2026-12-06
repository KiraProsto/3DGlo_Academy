export const formInputRules = {
  user_phone: /[^\d+()-]/g,
  user_name: /[^\p{Script=Cyrillic} ]/gu,
  user_message: /[^\p{Script=Cyrillic}\d\p{P} ]/gu,
};

const validateInputs = () => {
  Object.entries(formInputRules).forEach(([name, rule]) => {
    document
      .querySelectorAll(`form[name="user_form"] [name="${name}"]`)
      .forEach((field) => {
        field.addEventListener('input', () => {
          const cleanedValue = field.value.replace(rule, '');

          if (cleanedValue !== field.value) {
            field.value = cleanedValue;
          }
        });
      });
  });

  const blurRules = [
    ['.calc-block input.calc-item', /\D/g],
    ['form[name="user_form"] [name="user_name"]', formInputRules.user_name],
    ['form[name="user_form"] [name="user_phone"]', formInputRules.user_phone],
    ['form[name="user_form"] input[type="email"]', /[^a-z0-9@_.!~*'-]/gi],
  ];

  blurRules.forEach(([selector, rule]) => {
    document.querySelectorAll(selector).forEach((input) => {
      input.addEventListener('blur', () => {
        const cleanedValue = input.value
          .replace(rule, '')
          .replace(/[ -]{2,}/g, (group) => (group.includes('-') ? '-' : ' '))
          .replace(/^[ -]+|[ -]+$/g, '');

        input.value =
          input.name === 'user_name'
            ? cleanedValue
                .toLowerCase()
                .replace(/(^| )\p{L}/gu, (start) => start.toUpperCase())
            : cleanedValue;
      });
    });
  });
};

export default validateInputs;
