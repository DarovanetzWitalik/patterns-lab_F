import { getCurrentRoute, navigate } from '../../router.js';
import { clearElement, createElement } from '../../utils/dom.js';

const items = [
  { route: 'dashboard', icon: '🏠', label: 'Панель' },
  { route: 'subjects', icon: '📘', label: 'Предмети' },
  { route: 'tasks', icon: '✅', label: 'Завдання' },
  { route: 'notes', icon: '📝', label: 'Нотатки' },
  { route: 'timer', icon: '⏱️', label: 'Таймер' },
  { route: 'settings', icon: '⚙️', label: 'Налаштування' }
];

export function renderSidebar(root) {
  clearElement(root);

  const brand = createElement('div', 'brand', `
    <div class="brand__logo">SF</div>
    <div>
      <div class="brand__title">StudyFlow</div>
      <div class="brand__subtitle">Final Project</div>
    </div>
  `);

  const nav = createElement('nav', 'sidebar-nav');
  const currentRoute = getCurrentRoute();

  items.forEach((item) => {
    const button = createElement(
      'button',
      `sidebar-link ${currentRoute === item.route ? 'is-active' : ''}`,
      `<span>${item.icon}</span><span>${item.label}</span>`
    );

    button.addEventListener('click', () => navigate(item.route));
    nav.appendChild(button);
  });

  const footer = createElement('div', 'sidebar-footer', `
    <div>Чистий код</div>
    <div>Патерни • Refactoring</div>
  `);

  root.append(brand, nav, footer);
}
