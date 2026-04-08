const routes = [
  'dashboard',
  'subjects',
  'tasks',
  'notes',
  'timer',
  'settings'
];

export function getCurrentRoute() {
  const hash = window.location.hash.replace('#', '').trim();
  return routes.includes(hash) ? hash : 'dashboard';
}

export function navigate(route) {
  window.location.hash = route;
}

export function onRouteChange(handler) {
  window.addEventListener('hashchange', () => handler(getCurrentRoute()));
}
