import { createElement } from '../../utils/dom.js';
import { required } from '../../utils/validate.js';

export function createNoteForm(subjects, initialData = {}, onSubmit) {
  const options = subjects.map((subject) => {
    const selected = initialData.subjectId === subject.id ? 'selected' : '';
    return `<option value="${subject.id}" ${selected}>${subject.name}</option>`;
  }).join('');

  const form = createElement('form', 'stack');
  form.innerHTML = `
    <label>Заголовок<input name="title" value="${initialData.title || ''}" /></label>
    <label>Предмет<select name="subjectId"><option value="">Без предмета</option>${options}</select></label>
    <label>Текст<textarea name="content">${initialData.content || ''}</textarea></label>
    <div class="form-actions">
      <button class="primary-button" type="submit">Зберегти</button>
    </div>
  `;

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(form).entries());
    required(data.title, 'Заголовок');
    required(data.content, 'Текст');
    onSubmit(data);
  });

  return form;
}
