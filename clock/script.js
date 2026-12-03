const greeting = document.getElementById('greeting');
const weekday = document.getElementById('weekday');
const time = document.getElementById('time');
const newYear = document.getElementById('new-year');

const days = [
  'Воскресенье',
  'Понедельник',
  'Вторник',
  'Среда',
  'Четверг',
  'Пятница',
  'Суббота',
];

function getGreeting(hours) {
  if (hours < 5 || hours >= 23) return 'Доброй ночи';
  if (hours < 12) return 'Доброе утро';
  if (hours < 16) return 'Добрый день';
  return 'Добрый вечер';
}

function getDayWord(number) {
  const lastDigit = number % 10;
  const lastTwoDigits = number % 100;

  if (lastTwoDigits >= 11 && lastTwoDigits <= 14) return 'дней';
  if (lastDigit === 1) return 'день';
  if (lastDigit >= 2 && lastDigit <= 4) return 'дня';
  return 'дней';
}

function updateClock() {
  const now = new Date();
  const hours = now.getHours();
  const hours12 = String(hours % 12 || 12).padStart(2, '0');
  const minutes = String(now.getMinutes()).padStart(2, '0');
  const seconds = String(now.getSeconds()).padStart(2, '0');
  const period = hours < 12 ? 'AM' : 'PM';

  const today = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
  const januaryFirst = Date.UTC(now.getFullYear() + 1, 0, 1);
  const daysLeft = (januaryFirst - today) / 86400000;

  greeting.textContent = getGreeting(hours);
  weekday.textContent = 'Сегодня: ' + days[now.getDay()];
  time.textContent = `Текущее время: ${hours12}:${minutes}:${seconds} ${period}`;
  newYear.textContent = `До нового года осталось ${daysLeft} ${getDayWord(daysLeft)}`;
}

updateClock();
setInterval(updateClock, 1000);
