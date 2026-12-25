// 기능 화면 탭과 영상 재생.
import { $, mount, el } from '../lib/dom.js';
import { screens } from '../data/content.js';

const reduceMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

export function initScreens() {
  const tabs = $('#screen-tabs');
  const video = $('#screen-video');

  function select(index, play) {
    const s = screens[index];
    video.poster = `assets/video/${s.file}.jpg`;
    video.src = `assets/video/${s.file}.mp4`;
    video.setAttribute('aria-label', `${s.title} 화면`);
    $('#screen-caption').textContent = s.caption;
    [...tabs.children].forEach((b, i) => {
      b.setAttribute('aria-selected', String(i === index));
      b.tabIndex = i === index ? 0 : -1;
    });
    if (play && !reduceMotion()) video.play().catch(() => {});
  }

  mount('#screen-tabs', screens.map((s, i) =>
    el('button', { type: 'button', role: 'tab', 'aria-controls': 'screen-panel', onclick: () => select(i, true) }, s.title)));

  tabs.addEventListener('keydown', (e) => {
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    const now = [...tabs.children].indexOf(document.activeElement);
    const next = (now + step + screens.length) % screens.length;
    select(next, true);
    tabs.children[next].focus();
  });
  select(0, false);
}

/** 첫 화면 영상: 보일 때만 재생하고, 사용자가 멈추면 다시 틀지 않는다. */
export function initHeroVideo() {
  const video = $('#hero-video');
  const button = $('#hero-toggle');
  let wanted = !reduceMotion();
  const label = () => { button.textContent = video.paused ? '재생' : '일시정지'; };
  video.addEventListener('play', label);
  video.addEventListener('pause', label);
  button.addEventListener('click', () => {
    wanted = video.paused;
    if (wanted) video.play().catch(() => {});
    else video.pause();
  });
  new IntersectionObserver(([e]) => {
    if (e.isIntersecting && wanted) video.play().catch(() => {});
    else video.pause();
  }, { threshold: 0.4 }).observe(video);
}
