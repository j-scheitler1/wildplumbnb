const SWAP_POINT = 0.25;

function hasPassedSwapPoint(story, hero) {
  const holdDistance = story.offsetHeight - hero.offsetHeight;
  const scrolled = hero.getBoundingClientRect().top - story.getBoundingClientRect().top;
  return scrolled > holdDistance * SWAP_POINT;
}

function swapTextOnScroll(story) {
  const hero = story.querySelector('[data-hero]');
  const update = () => {
    story.classList.toggle('hero-story--swapped', hasPassedSwapPoint(story, hero));
  };

  update();
  window.addEventListener('scroll', update, { passive: true });
}

const story = document.querySelector('[data-hero-story]');
if (story) swapTextOnScroll(story);
