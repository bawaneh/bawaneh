const videos = [...document.querySelectorAll('video[data-loop]')];
const button = document.querySelector('.pause');
let paused = matchMedia('(prefers-reduced-motion: reduce)').matches;
const visible = new Set();

const update = () => {
  videos.forEach(video => {
    if (!paused && visible.has(video)) video.play().catch(() => {});
    else video.pause();
  });
  button.textContent = paused ? 'Play videos' : 'Pause videos';
};

const observer = new IntersectionObserver(entries => {
  entries.forEach(({ target, isIntersecting }) => visible[isIntersecting ? 'add' : 'delete'](target));
  update();
}, { threshold: 0.2 });

videos.forEach(video => observer.observe(video));
button.hidden = false;
button.addEventListener('click', () => { paused = !paused; update(); });
update();
