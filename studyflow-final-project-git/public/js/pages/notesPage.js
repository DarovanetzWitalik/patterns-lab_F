import { clearElement, createElement } from '../utils/dom.js';
import { formatDateTime } from '../utils/format.js';

export function renderNotesPage(root, state, actions) {
  clearElement(root);

  const toolbar = createElement('section', 'toolbar');
  toolbar.innerHTML = `
    <input class="input" id="note-search" placeholder="Пошук нотаток..." />
  `;
  const addButton = createElement('button', 'primary-button', 'Додати нотатку');
  addButton.addEventListener('click', actions.onCreate);
  toolbar.appendChild(addButton);

  const list = createElement('section', 'stack');

  state.notes.forEach((note) => {
    const card = createElement('article', 'card stack', `
      <div class="task-card__header">
        <div>
          <h3>${note.title}</h3>
          <p>Оновлено: ${formatDateTime(note.updatedAt)}</p>
        </div>
      </div>
      <p>${note.content}</p>
    `);

    const actionsRow = createElement('div', 'card-actions');
    const deleteButton = createElement('button', 'secondary-button', 'Видалити');
    deleteButton.addEventListener('click', () => actions.onDelete(note));
    actionsRow.appendChild(deleteButton);
    card.appendChild(actionsRow);
    list.appendChild(card);
  });

  toolbar.querySelector('#note-search').addEventListener('input', (event) => {
    actions.onSearch(event.target.value);
  });

  root.append(toolbar, list);
}
