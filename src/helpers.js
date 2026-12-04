export function animate({ duration, timing, draw }) {
  let startTime;
  let frameId = null;

  const update = (time) => {
    startTime ??= time;

    const timeFraction =
      duration <= 0 ? 1 : Math.min((time - startTime) / duration, 1);

    const progress = timing(timeFraction);

    frameId = timeFraction < 1 ? requestAnimationFrame(update) : null;
    draw(progress);
  };

  frameId = requestAnimationFrame(update);

  return () => {
    if (frameId !== null) {
      cancelAnimationFrame(frameId);
      frameId = null;
    }
  };
}
