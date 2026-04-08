import { createElement } from '../../utils/dom.js';
import { range, required } from '../../utils/validate.js';

export function createSubjectForm(initialData = {}, onSubmit) {
  const form = createElement('form', 'stack form-grid');
  form.innerHTML = `
    <label>Назва<input name="name" value="${initialData.name || ''}" /></label>
    <label>Викладач<input name="teacher" value="${initialData.teacher || ''}" /></label>
    <label>Аудиторія<input name="room" value="${initialData.room || ''}" /></label>
    <label>Колір<input name="color" type="color" value="${initialData.color || '#6366f1'}" /></label>
    <label>Дата іспиту<input name="examDate" type="date" value="${initialData.examDate || ''}" /></label>
    <label>Прогрес<input name="progress" type="number" min="0" max="100" value="${initialData.progress || 0}" /></label>
    <label class="full-width">Опис<textarea name="description">${initialData.description || ''}</textarea></label>
    <div class="full-width form-actions">
      <button class="primary-button" type="submit">Зберегти</button>
    </div>
  `;

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    const data = Object.fromEntries(new FormData(form).entries());
    required(data.name, 'Назва');
    range(data.progress, 0, 100, 'Прогрес');
    onSubmit(data);
  });

  return form;
}
