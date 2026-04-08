import { clearElement, createElement } from '../../utils/dom.js';

const titles = {
  dashboard: 'Інформаційна панель',
  subjects: 'Предмети',
  tasks: 'Завдання',
  notes: 'Нотатки',
  timer: 'Навчальний таймер',
  settings: 'Налаштування'
};

export function renderHeader(root, route, uiState) {
  clearElement(root);

  const heading = createElement('div', 'header-title', `
    <h1>${titles[route] || 'StudyFlow'}</h1>
    <p>Навчальний менеджер з файловим збереженням даних</p>
  `);

  const status = createElement('div', 'header-status');
  if (uiState.error) {
    status.innerHTML = `<div class="message message--error">${uiState.error}</div>`;
  } else if (uiState.success) {
    status.innerHTML = `<div class="message message--success">${uiState.success}</div>`;
  } else if (uiState.loading) {
    status.innerHTML = `<div class="message">Завантаження...</div>`;
  } else {
    status.innerHTML = `<div class="message">Стан системи: готово</div>`;
  }

  root.append(heading, status);
}
