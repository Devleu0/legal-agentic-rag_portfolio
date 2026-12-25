// 모바일 메뉴 열고 닫기.
import { $ } from '../lib/dom.js';

export function initNav() {
  const nav = $('#nav');
  const toggle = $('#nav-toggle');
  const setOpen = (open) => {
    nav.classList.toggle('nav--open', open);
    toggle.setAttribute('aria-expanded', String(open));
  };
  toggle.addEventListener('click', () => setOpen(!nav.classList.contains('nav--open')));
  $('#nav-menu').addEventListener('click', (e) => { if (e.target.closest('a')) setOpen(false); });
  addEventListener('keydown', (e) => { if (e.key === 'Escape') setOpen(false); });
}
