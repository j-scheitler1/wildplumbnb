import { createSmoothScroller } from './smooth-scroller.js';

const LARGE_SCREEN = window.matchMedia(
  '(width >= 64rem) and (height >= 34rem) and (prefers-reduced-motion: no-preference)',
);
const EFFORT_TO_MOVE_ON = 220;
const GIVE_WHILE_PUSHING = 0.2;
const RELEASE_DELAY = 250;
const GLIDE_TIME = 800;
const LINE_HEIGHT = 40;

function findStops(story) {
  const topOf = (element) => element.getBoundingClientRect().top + window.scrollY;
  const headerHeight = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop);
  const parts = [...story.querySelectorAll('[data-photo-story-text]')];
  const pinnedTop = parseFloat(getComputedStyle(parts[0].previousElementSibling).top);

  return [
    0,
    ...parts.map((part) => Math.round(topOf(part) - pinnedTop)),
    Math.round(topOf(story.nextElementSibling) - headerHeight),
  ];
}

function findNextStop(stops, position, isForward) {
  return isForward
    ? stops.find((stop) => stop > position + 1)
    : stops.findLast((stop) => stop < position - 1);
}

function pixelsScrolled({ deltaY, deltaMode }) {
  return deltaMode === WheelEvent.DOM_DELTA_LINE ? deltaY * LINE_HEIGHT : deltaY;
}

function isVerticalScroll({ ctrlKey, deltaX, deltaY }) {
  return !ctrlKey && Math.abs(deltaY) > Math.abs(deltaX);
}

/* Browsers' own scroll snapping can't set how much effort a step takes. */
function snapBetweenParts(story) {
  const scroller = createSmoothScroller();
  let restingPosition = 0;
  let effort = 0;
  let glidingUntil = 0;
  let releaseTimer;

  const settleAt = (position) => {
    restingPosition = position;
    effort = 0;
    scroller.scrollTo(position);
  };

  const push = (event) => {
    clearTimeout(releaseTimer);
    if (!scroller.isMoving() && effort === 0) restingPosition = window.scrollY;

    const nextStop = findNextStop(findStops(story), restingPosition, event.deltaY > 0);
    if (nextStop === undefined) return;

    event.preventDefault();
    effort += pixelsScrolled(event);

    if (Math.abs(effort) >= EFFORT_TO_MOVE_ON) {
      glidingUntil = performance.now() + GLIDE_TIME;
      settleAt(nextStop);
      return;
    }

    scroller.scrollTo(restingPosition + effort * GIVE_WHILE_PUSHING);
    releaseTimer = setTimeout(() => settleAt(restingPosition), RELEASE_DELAY);
  };

  const handleWheel = (event) => {
    if (!LARGE_SCREEN.matches || !isVerticalScroll(event)) return;

    if (performance.now() < glidingUntil) {
      event.preventDefault();
      return;
    }

    const isPastStory = window.scrollY > findStops(story).at(-1) + 1;
    if (!isPastStory) push(event);
  };

  window.addEventListener('wheel', handleWheel, { passive: false });
}

const story = document.querySelector('[data-photo-story]');
if (story) snapBetweenParts(story);
