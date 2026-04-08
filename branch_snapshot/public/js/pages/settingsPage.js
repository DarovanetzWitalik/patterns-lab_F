import { clearElement, createElement } from '../utils/dom.js';

export function renderSettingsPage(root, settings, actions) {
  clearElement(root);

  if (!settings) {
    root.appendChild(createElement('div', 'card', 'Налаштування недоступні.'));
    return;
  }

  const form = createElement('form', 'card stack');
  form.innerHTML = `
    <label>Тема
      <select name="theme">
        <option value="dark" ${settings.theme === 'dark' ? 'selected' : ''}>Темна</option>
        <option value="light" ${settings.theme === 'light' ? 'selected' : ''}>Світла</option>
      </select>
    </label>
    <label>Режим панелі
      <select name="dashboardMode">
        <option value="overview" ${settings.dashboardMode === 'overview' ? 'selected' : ''}>Overview</option>
        <option value="productivity" ${settings.dashboardMode === 'productivity' ? 'selected' : ''}>Productivity</option>
        <option value="deadlines" ${settings.dashboardMode === 'deadlines' ? 'selected' : ''}>Deadlines</option>
      </select>
    </label>
    <label>Таймер (хв)<input type="number" name="timerMinutes" min="1" value="${settings.timerMinutes}" /></label>
    <label>Перерва (хв)<input type="number" name="breakMinutes" min="1" value="${settings.breakMinutes}" /></label>
    <label>Довга перерва (хв)<input type="number" name="longBreakMinutes" min="1" value="${settings.longBreakMinutes}" /></label>
    <label>Кожні N циклів<input type="number" name="longBreakEvery" min="1" value="${settings.longBreakEvery}" /></label>
    <label class="checkbox-label">
      <input type="checkbox" name="showCompletedTasks" ${settings.showCompletedTasks ? 'checked' : ''} />
      Показувати завершені завдання
    </label>
    <div class="form-actions">
      <button class="primary-button" type="submit">Зберегти налаштування</button>
    </div>
  `;

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    const formData = new FormData(form);
    actions.onSave({
      theme: formData.get('theme'),
      dashboardMode: formData.get('dashboardMode'),
      timerMinutes: Number(formData.get('timerMinutes')),
      breakMinutes: Number(formData.get('breakMinutes')),
      longBreakMinutes: Number(formData.get('longBreakMinutes')),
      longBreakEvery: Number(formData.get('longBreakEvery')),
      showCompletedTasks: form.querySelector('input[name="showCompletedTasks"]').checked
    });
  });

  root.appendChild(form);
}
