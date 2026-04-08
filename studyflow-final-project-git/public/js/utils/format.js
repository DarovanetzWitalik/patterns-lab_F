export function formatDate(value) {
  if (!value) {
    return '—';
  }

  return new Date(value).toLocaleDateString('uk-UA', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric'
  });
}

export function formatDateTime(value) {
  if (!value) {
    return '—';
  }

  return new Date(value).toLocaleString('uk-UA');
}

export function formatMinutes(value) {
  const total = Number(value || 0);
  const hours = Math.floor(total / 60);
  const minutes = total % 60;

  if (!hours) {
    return `${minutes} хв`;
  }

  return `${hours} год ${minutes} хв`;
}

export function percent(value) {
  return `${Math.round(Number(value || 0))}%`;
}

export function capitalize(value) {
  return String(value || '').charAt(0).toUpperCase() + String(value || '').slice(1);
}
