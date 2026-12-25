// 작은 DOM 헬퍼.
export const $ = (sel, root = document) => root.querySelector(sel);

export function el(tag, attrs = {}, ...children) {
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (k.startsWith('on')) node.addEventListener(k.slice(2), v);
    else node.setAttribute(k, v);
  }
  node.append(...children.flat(Infinity).filter(Boolean));
  return node;
}

export const mount = (sel, ...nodes) => $(sel).append(...nodes.flat(Infinity));

/** 근거 문서로 가는 새 창 링크 */
export const sourceLink = ([label, href]) =>
  el('a', { class: 'source', href, target: '_blank', rel: 'noopener' }, label);
