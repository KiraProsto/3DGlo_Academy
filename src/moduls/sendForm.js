import { formInputRules } from './validateInputs';

const sendForm = ({ formId, someElem = [] }) => {
  const form = document.getElementById(formId);
  if (!form) return;

  const statusBlock = document.createElement('div');
  statusBlock.setAttribute('role', 'status');
  form.append(statusBlock);

  const preloader = document.createElement('span');
  preloader.className = 'sk-double-bounce';
  preloader.setAttribute('role', 'img');
  preloader.setAttribute('aria-label', 'Отправляем заявку');

  const firstCircle = document.createElement('span');
  firstCircle.className = 'sk-child';

  const secondCircle = document.createElement('span');
  secondCircle.className = 'sk-child sk-double-bounce-2';

  preloader.append(firstCircle, secondCircle);

  let isSending = false;

  const sendData = async (data) => {
    const response = await fetch('https://jsonplaceholder.typicode.com/posts', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
  };

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (isSending) return;

    const formBody = Object.fromEntries(new FormData(form));

    const hasInvalidValue = Object.entries(formBody).some(([name, value]) => {
      const rule = formInputRules[name];
      return rule && value.replace(rule, '') !== value;
    });

    if (hasInvalidValue) {
      statusBlock.textContent = 'Проверьте имя, телефон и сообщение.';
      return;
    }

    someElem.forEach(({ id, type }) => {
      const element = document.getElementById(id);
      if (!element) return;

      if (type === 'block') formBody[id] = element.textContent;
      if (type === 'input') formBody[id] = element.value;
    });

    isSending = true;
    statusBlock.replaceChildren(preloader);

    try {
      await sendData(formBody);
      form.reset();
      statusBlock.textContent = 'Спасибо! Наш менеджер с вами свяжется.';
    } catch {
      statusBlock.textContent = 'Ошибка отправки. Попробуйте ещё раз.';
    } finally {
      isSending = false;
    }
  });
};

export default sendForm;
