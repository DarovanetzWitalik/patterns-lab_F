export function filterTasks(tasks, mode) {
  const strategies = {
    all: (items) => items,
    active: (items) => items.filter((item) => item.status !== 'done'),
    completed: (items) => items.filter((item) => item.status === 'done'),
    urgent: (items) => items.filter((item) => item.priority === 'high')
  };

  const strategy = strategies[mode] || strategies.all;
  return strategy(tasks);
}
