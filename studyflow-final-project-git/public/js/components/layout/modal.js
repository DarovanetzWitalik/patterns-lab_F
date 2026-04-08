import { clearElement, createElement } from '../../utils/dom.js';

export function openModal(root, title, contentNode) {
  clearElement(root);

  const overlay = createElement('div', 'modal-overlay');
  const dialog = createElement('div', 'modal-dialog');
  const header = createElement('div', 'modal-header', `
    <h2>${title}</h2>
    <button class="icon-button" id="modal-close">✕</button>
  `);
  const body = createElement('div', 'modal-body');

  body.appendChild(contentNode);
  dialog.append(header, body);
  overlay.appendChild(dialog);
  root.appendChild(overlay);

  function close() {
    clearElement(root);
  }

  overlay.addEventListener('click', (event) => {
    if (event.target === overlay) {
      close();
    }
  });

  header.querySelector('#modal-close').addEventListener('click', close);

  return close;
}
