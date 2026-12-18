export const MAX_COMMENT_LENGTH = 200;

export function validatePriceRange(minPrice, maxPrice) {
  const errors = {};
  const hasMin = minPrice !== '' && minPrice !== null && minPrice !== undefined;
  const hasMax = maxPrice !== '' && maxPrice !== null && maxPrice !== undefined;

  const minVal = hasMin ? Number(minPrice) : null;
  const maxVal = hasMax ? Number(maxPrice) : null;

  if (minVal !== null && (Number.isNaN(minVal) || minVal < 0)) {
    errors.minPrice = 'Цена «от» не может быть отрицательной';
  }
  if (maxVal !== null && (Number.isNaN(maxVal) || maxVal < 0)) {
    errors.maxPrice = 'Цена «до» не может быть отрицательной';
  }
  if (
    minVal !== null &&
    maxVal !== null &&
    !errors.minPrice &&
    !errors.maxPrice &&
    minVal > maxVal
  ) {
    errors.minPrice = 'Цена «от» не может превышать цену «до»';
    errors.maxPrice = 'Цена «до» не может быть меньше цены «от»';
  }

  return errors;
}

export function validateCheckoutForm(values) {
  const errors = {};

  const fullName = values.fullName.trim();
  if (!fullName) {
    errors.fullName = 'Укажите имя и фамилию получателя';
  } else if (fullName.length < 3) {
    errors.fullName = 'Имя должно содержать не менее 3 символов';
  }

  const email = values.email.trim();
  if (!email) {
    errors.email = 'Укажите электронную почту';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = 'Введите корректный адрес электронной почты';
  }

  const phone = values.phone.trim();
  const digits = phone.replace(/\D/g, '');
  if (!phone) {
    errors.phone = 'Укажите контактный телефон';
  } else if (digits.length < 10 || digits.length > 15) {
    errors.phone = 'Введите номер из 10-15 цифр';
  }

  if (values.deliveryType === 'courier') {
    const address = values.address.trim();
    if (!address) {
      errors.address = 'Укажите адрес доставки';
    } else if (address.length < 8) {
      errors.address = 'Укажите более подробный адрес (улица, дом, квартира)';
    }
  }

  if (values.comment.length > MAX_COMMENT_LENGTH) {
    errors.comment = `Комментарий превышает ${MAX_COMMENT_LENGTH} символов (сейчас ${values.comment.length})`;
  }

  return errors;
}
