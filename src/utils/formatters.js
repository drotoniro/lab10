export function formatPrice(value) {
  const num = Number(value) || 0;
  return `${Math.round(num).toLocaleString('ru-RU')} ₽`;
}

export function formatRating(value) {
  const num = Number(value) || 0;
  return num.toLocaleString('ru-RU', {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  });
}
