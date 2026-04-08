import { createElement } from '../../utils/dom.js';

export function createStatCard(label, value, accent = 'blue') {
  return createElement('article', `card stat-card accent-${accent}`, `
    <div class="stat-card__label">${label}</div>
    <div class="stat-card__value">${value}</div>
  `);
}
