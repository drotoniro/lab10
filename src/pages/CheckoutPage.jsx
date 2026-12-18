import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCartContext } from '../context/CartContext';
import { MAX_COMMENT_LENGTH, validateCheckoutForm } from '../utils/validators';
import { formatPrice } from '../utils/formatters';
import CartSummary from '../components/CartSummary/CartSummary';
import { EmptyState } from '../components/StatusView/StatusView';
import styles from './CheckoutPage.module.css';

const INITIAL_DRAFT = {
  fullName: '',
  email: '',
  phone: '',
  address: '',
  deliveryType: 'courier',
  comment: '',
};

function CheckoutPage() {
  const { items, cartTotals, clearCart } = useCartContext();
  const [draft, setDraft] = useState(INITIAL_DRAFT);
  const [touched, setTouched] = useState({});
  const [hasSubmitted, setHasSubmitted] = useState(false);
  const [submittedOrder, setSubmittedOrder] = useState(null);

  const errors = validateCheckoutForm(draft);
  const isCommentOver = draft.comment.length > MAX_COMMENT_LENGTH;
  const isCommentNear = draft.comment.length >= MAX_COMMENT_LENGTH - 25 && !isCommentOver;

  const shouldShowError = (field) => {
    if (field === 'comment' && isCommentOver) return true;
    return Boolean(errors[field]) && (Boolean(touched[field]) || hasSubmitted);
  };

  const handleChange = (field) => (e) => {
    setDraft((prev) => ({ ...prev, [field]: e.target.value }));
  };

  const handleBlur = (field) => () => {
    setTouched((prev) => ({ ...prev, [field]: true }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (Object.keys(errors).length > 0) {
      setHasSubmitted(true);
      return;
    }

    setSubmittedOrder({
      number: `CR-${String(Date.now()).slice(-6)}`,
      fullName: draft.fullName.trim(),
      total: cartTotals.total,
    });
    clearCart();
    setDraft(INITIAL_DRAFT);
    setTouched({});
    setHasSubmitted(false);
  };

  if (submittedOrder) {
    return (
      <section className={styles.page}>
        <h1 className={styles.title}>Заказ оформлен</h1>
        <div className={styles.successBox} role="status" aria-live="polite">
          <h2 className={styles.successTitle}>Номер заказа: {submittedOrder.number}</h2>
          <p>
            Спасибо, {submittedOrder.fullName}. Заказ на сумму {formatPrice(submittedOrder.total)} принят в обработку.
          </p>
          <Link to="/" className={styles.successLink}>
            Вернуться в каталог
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className={styles.page}>
      <h1 className={styles.title}>Оформление заказа</h1>

      {items.length === 0 ? (
        <EmptyState
          title="Нечего оформлять"
          message="Добавьте товары в корзину перед переходом к оформлению заказа."
        />
      ) : (
        <div className={styles.layout}>
          <form className={styles.form} onSubmit={handleSubmit} noValidate>
            <div className={styles.field}>
              <label htmlFor="checkout-name" className={styles.label}>
                Имя и фамилия
              </label>
              <input
                id="checkout-name"
                type="text"
                className={`${styles.input} ${shouldShowError('fullName') ? styles.inputInvalid : ''}`}
                value={draft.fullName}
                onChange={handleChange('fullName')}
                onBlur={handleBlur('fullName')}
                placeholder="Иван Петров"
                aria-invalid={shouldShowError('fullName')}
                aria-describedby={shouldShowError('fullName') ? 'checkout-name-error' : undefined}
              />
              {shouldShowError('fullName') && (
                <p id="checkout-name-error" className={styles.error} role="alert">
                  {errors.fullName}
                </p>
              )}
            </div>

            <div className={styles.field}>
              <label htmlFor="checkout-email" className={styles.label}>
                Электронная почта
              </label>
              <input
                id="checkout-email"
                type="email"
                className={`${styles.input} ${shouldShowError('email') ? styles.inputInvalid : ''}`}
                value={draft.email}
                onChange={handleChange('email')}
                onBlur={handleBlur('email')}
                placeholder="name@example.com"
                aria-invalid={shouldShowError('email')}
                aria-describedby={shouldShowError('email') ? 'checkout-email-error' : undefined}
              />
              {shouldShowError('email') && (
                <p id="checkout-email-error" className={styles.error} role="alert">
                  {errors.email}
                </p>
              )}
            </div>

            <div className={styles.field}>
              <label htmlFor="checkout-phone" className={styles.label}>
                Телефон
              </label>
              <input
                id="checkout-phone"
                type="tel"
                className={`${styles.input} ${shouldShowError('phone') ? styles.inputInvalid : ''}`}
                value={draft.phone}
                onChange={handleChange('phone')}
                onBlur={handleBlur('phone')}
                placeholder="+7 (999) 123-45-67"
                aria-invalid={shouldShowError('phone')}
                aria-describedby={shouldShowError('phone') ? 'checkout-phone-error' : undefined}
              />
              {shouldShowError('phone') && (
                <p id="checkout-phone-error" className={styles.error} role="alert">
                  {errors.phone}
                </p>
              )}
            </div>

            <div className={styles.field}>
              <label htmlFor="checkout-delivery" className={styles.label}>
                Способ получения
              </label>
              <select
                id="checkout-delivery"
                className={styles.select}
                value={draft.deliveryType}
                onChange={handleChange('deliveryType')}
              >
                <option value="courier">Курьерская доставка</option>
                <option value="pickup">Самовывоз из пункта выдачи</option>
              </select>
            </div>

            {draft.deliveryType === 'courier' && (
              <div className={styles.field}>
                <label htmlFor="checkout-address" className={styles.label}>
                  Адрес доставки
                </label>
                <input
                  id="checkout-address"
                  type="text"
                  className={`${styles.input} ${shouldShowError('address') ? styles.inputInvalid : ''}`}
                  value={draft.address}
                  onChange={handleChange('address')}
                  onBlur={handleBlur('address')}
                  placeholder="г. Омск, пр. Мира, д. 11, кв. 42"
                  aria-invalid={shouldShowError('address')}
                  aria-describedby={shouldShowError('address') ? 'checkout-address-error' : undefined}
                />
                {shouldShowError('address') && (
                  <p id="checkout-address-error" className={styles.error} role="alert">
                    {errors.address}
                  </p>
                )}
              </div>
            )}

            <div className={styles.field}>
              <label htmlFor="checkout-comment" className={styles.label}>
                Комментарий к заказу
              </label>
              <textarea
                id="checkout-comment"
                className={`${styles.textarea} ${shouldShowError('comment') ? styles.inputInvalid : ''}`}
                value={draft.comment}
                onChange={handleChange('comment')}
                onBlur={handleBlur('comment')}
                placeholder="Пожелания по времени доставки или проверке комплектации"
                aria-invalid={shouldShowError('comment')}
                aria-describedby={
                  shouldShowError('comment')
                    ? 'checkout-comment-error checkout-comment-counter'
                    : 'checkout-comment-counter'
                }
              />
              <div className={styles.metaRow}>
                {shouldShowError('comment') && (
                  <p id="checkout-comment-error" className={styles.error} role="alert">
                    {errors.comment}
                  </p>
                )}
                <span
                  id="checkout-comment-counter"
                  className={`${styles.counter} ${
                    isCommentOver ? styles.counterOver : isCommentNear ? styles.counterNear : ''
                  }`}
                >
                  {draft.comment.length} / {MAX_COMMENT_LENGTH}
                </span>
              </div>
            </div>

            <button type="submit" className={styles.submitBtn} disabled={isCommentOver}>
              Подтвердить заказ
            </button>
          </form>

          <div className={styles.summaryCol}>
            <CartSummary totals={cartTotals} showPromo={false} />
          </div>
        </div>
      )}
    </section>
  );
}

export default CheckoutPage;
