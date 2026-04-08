import { clearElement, createElement } from '../utils/dom.js';
import { createTaskCard } from '../components/cards/taskCard.js';

export function renderTasksPage(root, state, actions) {
  clearElement(root);

  const toolbar = createElement('section', 'toolbar');
  toolbar.innerHTML = `
    <div class="toolbar__filters">
      <input class="input" id="task-search" placeholder="Пошук задач..." />
      <select class="select" id="task-filter">
        <option value="">Усі статуси</option>
        <option value="todo">To do</option>
        <option value="in-progress">In progress</option>
        <option value="done">Done</option>
      </select>
    </div>
  `;

  const addButton = createElement('button', 'primary-button', 'Додати завдання');
  addButton.addEventListener('click', actions.onCreate);
  toolbar.appendChild(addButton);

  const grid = createElement('section', 'card-grid');
  const subjectMap = Object.fromEntries(state.subjects.map((subject) => [subject.id, subject.name]));

  state.tasks.forEach((task) => {
    grid.appendChild(createTaskCard(task, subjectMap[task.subjectId], {
      onStatusChange: actions.onStatusChange,
      onDelete: actions.onDelete
    }));
  });

  toolbar.querySelector('#task-search').addEventListener('input', (event) => {
    actions.onSearch(event.target.value);
  });

  toolbar.querySelector('#task-filter').addEventListener('change', (event) => {
    actions.onFilterStatus(event.target.value);
  });

  root.append(toolbar, grid);
}
