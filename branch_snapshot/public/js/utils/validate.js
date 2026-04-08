export function required(value, label) {
  if (!String(value || '').trim()) {
    throw new Error(`Поле "${label}" є обов’язковим.`);
  }
}

export function range(value, min, max, label) {
  const number = Number(value);

  if (Number.isNaN(number) || number < min || number > max) {
    throw new Error(`Поле "${label}" має бути у межах ${min}-${max}.`);
  }
}

export function parseTags(value) {
  return String(value || '')
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean);
}
