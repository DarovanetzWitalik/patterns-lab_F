import { createElement } from '../../utils/dom.js';
import { parseTags, range, required } from '../../utils/validate.js';

export function createTaskForm(subjects, initialData = {}, onSubmit) {
  const options = subjects.map((subject) => {
    const selected = initialData.subjectId === subject.id ? 'selected' : '';
    return `<option value="${subject.id}" ${selected}>${subject.name}</option>`;
  }).join('');

  const form = createElement('form', 'stack form-grid');
  form.innerHTML = `
    <label>Назва<input name="title" value="${initialData.title || ''}" /></label>
    <label>Предмет<select name="subjectId"><option value="">Без предмета</option>${options}</select></label>
    <label>Пріоритет
      <select name="priority">
        <option value="low" ${initialData.priority === 'low' ? 'selected' : ''}>Низький</option>
        <option value="medium" ${initialData.priority !== 'high' && initialData.priority !== 'low' ? 'selected' : ''}>Середній</option>
        <option value="high" ${initialData.priority === 'high' ? 'selected' : ''}>Високий</option>
      </select>
    </label>
    <label>Статус
      <select name="status">
        <option value="todo" ${initialData.status === 'todo' ? 'selected' : ''}>To do</option>
        <option value="in-progress" ${initialData.status === 'in-progress' ? 'selected' : ''}>In progress</option>
        <option value="done" ${initialData.status === 'done' ? 'selected' : ''}>Done</option>
      </select>
    </label>
    <label>Дедлайн<input name="dueDate" type="date" value="${initialData.dueDate || ''}" /></label>
    <label>Години<input name="estimate" type="number" min="1" max="40" value="${initialData.estimate || 1}" /></label>
    <label class="full-width">Опис<textarea name="description">${initialData.description || ''}</textarea></label>
    <label class="full-width">Теги через кому<input name="tags" value="${(initialData.tags || []).join(', ')}" /></label>
    <div class="full-width form-actions">
      <button class="primary-button" type="submit">Зберегти</button>
    </div>
  `;

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(form).entries());
    required(data.title, 'Назва');
    range(data.estimate, 1, 40, 'Години');
    onSubmit({
      ...data,
      tags: parseTags(data.tags)
    });
  });

  return form;
}
