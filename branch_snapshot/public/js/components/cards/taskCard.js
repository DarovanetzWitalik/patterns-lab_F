import { createElement } from '../../utils/dom.js';
import { formatDate } from '../../utils/format.js';

const labels = {
  todo: 'To do',
  'in-progress': 'In progress',
  done: 'Done',
  low: 'Низький',
  medium: 'Середній',
  high: 'Високий'
};

export function createTaskCard(task, subjectName, actions = {}) {
  const card = createElement('article', 'card task-card', `
    <div class="task-card__header">
      <div>
        <h3>${task.title}</h3>
        <p>${subjectName || 'Без предмета'}</p>
      </div>
      <span class="badge badge--${task.status}">${labels[task.status]}</span>
    </div>
    <p class="task-card__text">${task.description || 'Опис відсутній'}</p>
    <div class="task-card__meta">
      <span>Дедлайн: ${formatDate(task.dueDate)}</span>
      <span>Пріоритет: ${labels[task.priority]}</span>
      <span>Оцінка: ${task.estimate} год</span>
    </div>
    <div class="task-card__tags">
      ${(task.tags || []).map((tag) => `<span class="tag">${tag}</span>`).join('')}
    </div>
  `);

  const actionRow = createElement('div', 'card-actions');

  if (actions.onStatusChange) {
    const select = createElement('select', 'select');
    ['todo', 'in-progress', 'done'].forEach((value) => {
      const option = createElement('option');
      option.value = value;
      option.textContent = labels[value];
      option.selected = task.status === value;
      select.appendChild(option);
    });

    select.addEventListener('change', (event) => actions.onStatusChange(task, event.target.value));
    actionRow.appendChild(select);
  }

  if (actions.onDelete) {
    const button = createElement('button', 'secondary-button', 'Видалити');
    button.addEventListener('click', () => actions.onDelete(task));
    actionRow.appendChild(button);
  }

  if (actionRow.children.length) {
    card.appendChild(actionRow);
  }

  return card;
}
