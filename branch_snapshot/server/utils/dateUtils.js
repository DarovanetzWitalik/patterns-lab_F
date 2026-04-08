export function toIsoDate(date) {
  return new Date(date).toISOString().slice(0, 10);
}

export function isPast(dateString) {
  if (!dateString) {
    return false;
  }

  const target = new Date(`${dateString}T23:59:59`);
  return target.getTime() < Date.now();
}

export function diffInDays(dateString) {
  const target = new Date(`${dateString}T12:00:00`);
  const now = new Date();
  const diff = target.getTime() - now.getTime();
  return Math.ceil(diff / (1000 * 60 * 60 * 24));
}

export function minutesBetween(start, finish) {
  return Math.round((new Date(finish).getTime() - new Date(start).getTime()) / 60000);
}

export function groupByDate(items, key) {
  return items.reduce((accumulator, item) => {
    const date = toIsoDate(item[key]);
    if (!accumulator[date]) {
      accumulator[date] = [];
    }
    accumulator[date].push(item);
    return accumulator;
  }, {});
}

export function startOfWeek(base = new Date()) {
  const date = new Date(base);
  const day = date.getDay() || 7;
  date.setDate(date.getDate() - day + 1);
  date.setHours(0, 0, 0, 0);
  return date;
}

export function endOfWeek(base = new Date()) {
  const date = startOfWeek(base);
  date.setDate(date.getDate() + 6);
  date.setHours(23, 59, 59, 999);
  return date;
}
