// 진입점: 모듈 조립만 담당한다.
import { renderStatic } from './sections/render.js';
import { initScreens, initHeroVideo } from './sections/screens.js';
import { initNav } from './sections/nav.js';

renderStatic();
initScreens();
initHeroVideo();
initNav();
