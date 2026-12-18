import { Link } from 'react-router-dom';
import { useCartContext } from '../context/CartContext';
import { formatPrice } from '../utils/formatters';
import CartSummary from '../components/CartSummary/CartSummary';
import { EmptyState } from '../components/StatusView/StatusView';
import styles from './CartPage.module.css';

function CartPage() {
  const {
    items,
    promoCode,
    setPromoCode,
    cartTotals,
    updateQuantity,
    removeFromCart,
    clearCart,
  } = useCartContext();

  const handleImageError = (e) => {
    e.currentTarget.onerror = null;
    e.currentTarget.src = '/placeholder.svg';
  };

  return (
    <section className={styles.page}>
      <div className={styles.header}>
        <h1 className={styles.title}>Корзина</h1>
        {items.length > 0 && (
          <button type="button" className={styles.clearBtn} onClick={clearCart}>
            Очистить корзину
          </button>
        )}
      </div>

      {items.length === 0 ? (
        <EmptyState
          title="Корзина пока пуста"
          message="Добавьте комплектующие из каталога, чтобы рассчитать скидку, НДС и оформить заказ."
        />
      ) : (
        <div className={styles.content}>
          <div className={styles.list}>
            {items.map((item) => (
              <article key={item.productId} className={styles.item}>
                <img
                  src={item.image || '/placeholder.svg'}
                  alt={item.title}
                  className={styles.thumb}
                  onError={handleImageError}
                />

                <div className={styles.itemInfo}>
                  <Link to={`/product/${item.productId}`} className={styles.itemTitle}>
                    {item.title}
                  </Link>
                  <span className={styles.itemUnitPrice}>
                    {formatPrice(item.price)} x {item.quantity} = {formatPrice(item.price * item.quantity)}
                  </span>
                </div>

                <div className={styles.controls}>
                  <button
                    type="button"
                    className={styles.qtyBtn}
                    onClick={() => updateQuantity(item.productId, -1)}
                    aria-label={`Уменьшить количество ${item.title}`}
                  >
                    -
                  </button>
                  <span className={styles.qtyValue}>{item.quantity}</span>
                  <button
                    type="button"
                    className={styles.qtyBtn}
                    onClick={() => updateQuantity(item.productId, 1)}
                    aria-label={`Увеличить количество ${item.title}`}
                  >
                    +
                  </button>
                  <button
                    type="button"
                    className={styles.removeBtn}
                    onClick={() => removeFromCart(item.productId)}
                  >
                    Удалить
                  </button>
                </div>
              </article>
            ))}
          </div>

          <div className={styles.summaryCol}>
            <CartSummary
              totals={cartTotals}
              promoCode={promoCode}
              onApplyPromo={setPromoCode}
              actionNode={
                <Link to="/checkout" className={styles.checkoutLink}>
                  Перейти к оформлению
                </Link>
              }
            />
          </div>
        </div>
      )}
    </section>
  );
}

export default CartPage;
