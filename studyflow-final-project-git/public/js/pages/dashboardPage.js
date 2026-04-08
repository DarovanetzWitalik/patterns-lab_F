import { createElement, clearElement, fragment } from '../utils/dom.js';
import { createStatCard } from '../components/cards/statCard.js';
import { formatMinutes } from '../utils/format.js';

export function renderDashboardPage(root, state) {
  clearElement(root);

  const dashboard = state.dashboard;

  if (!dashboard) {
    root.appendChild(createElement('div', 'card', 'Немає даних для панелі.'));
    return;
  }

  const stats = createElement('section', 'dashboard-grid');
  const summary = dashboard.stats;
  const cards = [
    createStatCard('Завдання всього', summary.tasks.total, 'blue'),
    createStatCard('В роботі', summary.tasks.inProgress, 'violet'),
    createStatCard('Завершено', summary.tasks.done, 'green'),
    createStatCard('Середній прогрес', `${summary.subjects.averageProgress}%`, 'orange'),
    createStatCard('Навчальні сесії', summary.sessions.total, 'blue'),
    createStatCard('Фокус-хвилини', formatMinutes(summary.sessions.totalMinutes), 'green')
  ];

  stats.appendChild(fragment(cards));

  const deadlines = createElement('section', 'card stack');
  deadlines.innerHTML = `<h2>Найближчі дедлайни</h2>`;
  const deadlineList = createElement('div', 'stack');

  dashboard.upcomingDeadlines.forEach((item) => {
    const row = createElement('div', 'list-row', `
      <strong>${item.title}</strong>
      <span>${item.dueDate || 'Без дати'} • ${item.daysLeft} дн.</span>
    `);
    deadlineList.appendChild(row);
  });

  const focus = createElement('section', 'card stack');
  focus.innerHTML = `<h2>Розподіл фокусу по предметах</h2>`;
  const focusList = createElement('div', 'stack');

  dashboard.focusBySubject.forEach((item) => {
    const row = createElement('div', 'list-row', `
      <strong>${item.name}</strong>
      <span>${formatMinutes(item.minutes)}</span>
    `);
    focusList.appendChild(row);
  });

  const notes = createElement('section', 'card stack');
  notes.innerHTML = `<h2>Останні нотатки</h2>`;
  const noteList = createElement('div', 'stack');

  dashboard.recentNotes.forEach((item) => {
    const row = createElement('div', 'list-row', `
      <strong>${item.title}</strong>
      <span>${item.content.slice(0, 90)}...</span>
    `);
    noteList.appendChild(row);
  });

  deadlines.appendChild(deadlineList);
  focus.appendChild(focusList);
  notes.appendChild(noteList);

  root.append(stats, deadlines, focus, notes);
}
