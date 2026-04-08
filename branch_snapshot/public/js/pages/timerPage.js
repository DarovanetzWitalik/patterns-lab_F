import { clearElement, createElement } from '../utils/dom.js';

export function renderTimerPage(root, timerState, settings, actions) {
  clearElement(root);

  const minutes = String(Math.floor(timerState.secondsLeft / 60)).padStart(2, '0');
  const seconds = String(timerState.secondsLeft % 60).padStart(2, '0');

  const card = createElement('section', 'card timer-card');
  card.innerHTML = `
    <div class="timer-card__mode">Режим: ${timerState.mode}</div>
    <div class="timer-card__clock">${minutes}:${seconds}</div>
    <div class="timer-card__meta">Завершених циклів: ${timerState.completedCycles}</div>
  `;

  const controls = createElement('div', 'toolbar');
  const toggleButton = createElement('button', 'primary-button', timerState.active ? 'Пауза' : 'Старт');
  toggleButton.addEventListener('click', actions.onToggle);

  const resetButton = createElement('button', 'secondary-button', 'Скинути');
  resetButton.addEventListener('click', actions.onReset);

  const saveButton = createElement('button', 'secondary-button', 'Зберегти сесію');
  saveButton.addEventListener('click', actions.onSaveSession);

  controls.append(toggleButton, resetButton, saveButton);

  const hint = createElement('div', 'card', `
    Поточна тривалість фокус-сесії: <strong>${settings?.timerMinutes || 25} хв</strong>.
  `);

  root.append(card, controls, hint);
}
