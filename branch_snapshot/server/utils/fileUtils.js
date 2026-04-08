export function sortByCreatedAt(items, direction = 'desc') {
  const factor = direction === 'asc' ? 1 : -1;

  return [...items].sort((left, right) => {
    const a = new Date(left.createdAt || left.updatedAt || 0).getTime();
    const b = new Date(right.createdAt || right.updatedAt || 0).getTime();
    return (a - b) * factor;
  });
}

export function normalizeText(value) {
  return String(value || '').trim();
}

export function includesText(value, query) {
  return normalizeText(value).toLowerCase().includes(normalizeText(query).toLowerCase());
}

export function pick(object, fields) {
  return fields.reduce((accumulator, field) => {
    if (Object.prototype.hasOwnProperty.call(object, field)) {
      accumulator[field] = object[field];
    }
    return accumulator;
  }, {});
}
