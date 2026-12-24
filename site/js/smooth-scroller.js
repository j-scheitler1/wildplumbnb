const STIFFNESS = 7;
const CLOSE_ENOUGH = 0.5;
const LONGEST_FRAME = 1 / 30;

/* A spring without bounce: speed never changes abruptly, even when the target does. */
function moveSpring({ distance, speed }, seconds) {
  const decay = Math.exp(-STIFFNESS * seconds);
  const pull = speed + STIFFNESS * distance;
  return {
    distance: (distance + pull * seconds) * decay,
    speed: (speed - STIFFNESS * pull * seconds) * decay,
  };
}

export function createSmoothScroller() {
  let target = 0;
  let position = 0;
  let speed = 0;
  let lastFrame = 0;
  let isMoving = false;

  const step = (now) => {
    const wasScrolledElsewhere = Math.abs(window.scrollY - position) > 2;
    if (wasScrolledElsewhere) {
      isMoving = false;
      return;
    }

    const seconds = Math.min((now - lastFrame) / 1000, LONGEST_FRAME);
    lastFrame = now;
    const next = moveSpring({ distance: position - target, speed }, seconds);
    const hasArrived =
      Math.abs(next.distance) < CLOSE_ENOUGH && Math.abs(next.speed) < STIFFNESS * CLOSE_ENOUGH;

    speed = next.speed;
    position = hasArrived ? target : target + next.distance;
    window.scrollTo({ top: position, behavior: 'instant' });
    isMoving = !hasArrived;
    if (isMoving) requestAnimationFrame(step);
  };

  const scrollTo = (top) => {
    const limit = document.documentElement.scrollHeight - window.innerHeight;
    target = Math.max(0, Math.min(top, limit));
    if (isMoving) return;

    isMoving = true;
    position = window.scrollY;
    speed = 0;
    lastFrame = performance.now();
    requestAnimationFrame(step);
  };

  return { scrollTo, isMoving: () => isMoving };
}
