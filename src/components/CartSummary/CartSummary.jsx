import { useState } from 'react';
import { formatPrice } from '../../utils/formatters';
import { VALID_PROMO_CODE } from '../../utils/calculations';
import styles from './CartSummary.module.css';

function CartSummary({ totals, promoCode, onApplyPromo, showPromo = true, actionNode = null }) {
  const [draftPromo, setDraftPromo] = useState(promoCode || '');

  const handlePromoSubmit = (e) => {
    e.preventDefault();
    if (onApplyPromo) {
      onApplyPromo(draftPromo.trim());
    }
  };

  return (
    <section className={styles.summary} aria-label="Итоговый расчёт заказа">
      <h2 className={styles.heading}>Расчёт стоимости</h2>

      <div className={styles.row}>
        <span className={styles.muted}>Сумма без скидки</span>
        <span className={styles.value}>{formatPrice(totals.subtotal)}</span>
      </div>

      <div className={styles.row}>
        <span className={styles.muted}>
          {totals.discountReason || 'Скидка'}
        </span>
        <span className={`${styles.value} ${totals.discountAmount > 0 ? styles.discount : ''}`}>
          {totals.discountAmount > 0 ? `-${formatPrice(totals.discountAmount)}` : '0 ₽'}
        </span>
      </div>

      <div className={styles.row}>
        <span className={styles.muted}>НДС (20%)</span>
        <span className={styles.value}>{formatPrice(totals.vatAmount)}</span>
      </div>

      <div className={`${styles.row} ${styles.totalRow}`}>
        <span>Итого к оплате</span>
        <span className={styles.value}>{formatPrice(totals.total)}</span>
      </div>

      {showPromo && onApplyPromo && (
        <form className={styles.promoForm} onSubmit={handlePromoSubmit}>
          <input
            type="text"
            className={styles.promoInput}
            value={draftPromo}
            onChange={(e) => setDraftPromo(e.target.value)}
            placeholder={`Промокод (${VALID_PROMO_CODE})`}
            aria-label="Промокод на скидку"
          />
          <button type="submit" className={styles.promoBtn}>
            Применить
          </button>
        </form>
      )}

      {showPromo && (
        <p className={styles.promoHint}>
          Автоматическая скидка 10% от 100 000 ₽ или по промокоду {VALID_PROMO_CODE}.
        </p>
      )}

      {actionNode}
    </section>
  );
}

export default CartSummary;
