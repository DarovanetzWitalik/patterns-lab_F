import { clearElement, createElement } from '../utils/dom.js';
import { createSubjectCard } from '../components/cards/subjectCard.js';

export function renderSubjectsPage(root, state, actions) {
  clearElement(root);

  const toolbar = createElement('section', 'toolbar');
  const addButton = createElement('button', 'primary-button', 'Додати предмет');
  addButton.addEventListener('click', actions.onCreate);
  toolbar.appendChild(addButton);

  const grid = createElement('section', 'card-grid');

  state.subjects.forEach((subject) => {
    grid.appendChild(createSubjectCard(subject, {
      onDelete: actions.onDelete
    }));
  });

  root.append(toolbar, grid);
}
