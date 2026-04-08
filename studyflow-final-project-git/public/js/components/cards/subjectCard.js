import { createElement } from '../../utils/dom.js';
import { formatDate, percent } from '../../utils/format.js';

export function createSubjectCard(subject, options = {}) {
  const card = createElement('article', 'card subject-card', `
    <div class="subject-card__top">
      <div class="subject-card__dot" style="background:${subject.color}"></div>
      <div>
        <h3>${subject.name}</h3>
        <p>${subject.teacher || 'Викладач не вказаний'}</p>
      </div>
    </div>
    <div class="subject-card__meta">
      <span>Аудиторія: ${subject.room || '—'}</span>
      <span>Іспит: ${formatDate(subject.examDate)}</span>
    </div>
    <div class="progress">
      <div class="progress__bar" style="width:${subject.progress}%"></div>
    </div>
    <div class="subject-card__bottom">
      <strong>${percent(subject.progress)}</strong>
      <span>${subject.description || ''}</span>
    </div>
  `);

  if (options.onDelete) {
    const actions = createElement('div', 'card-actions');
    const deleteButton = createElement('button', 'secondary-button', 'Видалити');
    deleteButton.addEventListener('click', () => options.onDelete(subject));
    actions.appendChild(deleteButton);
    card.appendChild(actions);
  }

  return card;
}
