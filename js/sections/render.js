// 데이터 → 정적 섹션 렌더링.
import { $, el, mount, sourceLink } from '../lib/dom.js';
import * as c from '../data/content.js';

const pairs = (rows) => rows.map(([k, v]) => el('div', {}, el('dt', {}, k), el('dd', {}, v)));
const items = (rows) => rows.map((t) => el('li', {}, t));

function decision(d) {
  const metric = el('p', { class: 'metric' },
    el('span', { class: 'metric__label' }, d.metric.label),
    d.metric.before && [el('span', { class: 'metric__before' }, d.metric.before), el('span', { class: 'metric__arrow' }, '→')],
    el('strong', {}, d.metric.after));
  return el('article', { class: 'decision' },
    el('h3', {}, d.title),
    el('div', { class: 'decision__body' },
      el('p', {}, el('b', {}, '문제'), d.problem),
      el('p', {}, el('b', {}, '결정'), d.decision)),
    el('div', { class: 'decision__result' },
      metric, el('p', { class: 'decision__note' }, d.note), sourceLink(d.source)));
}

const bar = (label, value, kind) =>
  el('div', { class: `bar bar--${kind}` },
    el('span', { class: 'bar__label' }, label),
    el('span', { class: 'bar__track' }, el('span', { class: 'bar__fill', style: `width:${value}%` })),
    el('span', { class: 'bar__value' }, `${value}%`));

export function renderStatic() {
  $('#repo-link').href = c.REPO;
  mount('#facts', pairs(c.facts));
  mount('#role-list', items(c.role));
  mount('#pipeline-list', c.pipeline.map((s) =>
    el('li', s.key ? { class: 'is-key' } : {}, el('h3', {}, el('span', {}, s.title)), el('p', {}, s.body))));
  mount('#decision-list', c.decisions.map(decision));
  mount('#chart', c.results.map((r) =>
    el('div', { class: 'chart__row' },
      el('h3', {}, r.model),
      el('div', {}, bar('진흥', r.ours, 'ours'), bar('단독', r.alone, 'alone')),
      el('p', {}, el('strong', {}, r.diff), `95% 신뢰구간 ${r.ci}`))));
  mount('#limits', items(c.limits));
  mount('#result-sources', el('span', {}, '근거 문서'), c.resultSources.map(sourceLink));
  mount('#stack-list', pairs(c.stack));
  mount('#practice-list', items(c.practices));
}
