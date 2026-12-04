const timer = (deadline) => {
  const timerHours = document.getElementById('timer-hours');
  const timerMinutes = document.getElementById('timer-minutes');
  const timerSeconds = document.getElementById('timer-seconds');
  const dateStop = new Date(deadline).getTime();

  const getTimeRemaining = () => {
    let timeRemainig = Math.max(0, Math.ceil((dateStop - Date.now()) / 1000));
    let hours = Math.floor(timeRemainig / 3600);
    let minutes = Math.floor((timeRemainig / 60) % 60);
    let seconds = Math.floor(timeRemainig % 60);

    timerHours.textContent = String(hours).padStart(2, '0');
    timerMinutes.textContent = String(minutes).padStart(2, '0');
    timerSeconds.textContent = String(seconds).padStart(2, '0');

    return timeRemainig;
  };

  if (getTimeRemaining() > 0) {
    const intervalId = setInterval(() => {
      if (getTimeRemaining() === 0) {
        clearInterval(intervalId);
      }
    }, 1000);
  }
};

export default timer;
