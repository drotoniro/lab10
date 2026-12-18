import { Link, useLocation } from 'react-router-dom';
import { formatPrice, formatRating } from '../../utils/formatters';
import styles from './ProductCard.module.css';

function ProductCard({ product, onAddToCart }) {
  const location = useLocation();
  const linkState = {
    product,
    from: `${location.pathname}${location.search}`,
  };

  const handleImageError = (e) => {
    e.currentTarget.onerror = null;
    e.currentTarget.src = '/placeholder.svg';
  };

  return (
    <article className={styles.card}>
      <Link to={`/product/${product.id}`} state={linkState} className={styles.mediaLink}>
        <img
          src={product.image || '/placeholder.svg'}
          alt={product.title}
          className={styles.image}
          loading="lazy"
          onError={handleImageError}
        />
      </Link>

      <div className={styles.body}>
        <div className={styles.meta}>
          <span>{product.category}</span>
          <span>Рейтинг {formatRating(product.rating)}</span>
        </div>

        <Link to={`/product/${product.id}`} state={linkState} className={styles.titleLink}>
          <h3 className={styles.title}>{product.title}</h3>
        </Link>

        <span className={product.inStock ? styles.stockIn : styles.stockOut}>
          {product.inStock ? 'В наличии на складе' : 'Под заказ'}
        </span>

        <div className={styles.bottom}>
          <span className={styles.price}>{formatPrice(product.price)}</span>
          <button
            type="button"
            className={styles.addBtn}
            disabled={!product.inStock}
            onClick={() => onAddToCart(product)}
          >
            {product.inStock ? 'В корзину' : 'Нет в наличии'}
          </button>
        </div>
      </div>
    </article>
  );
}

export default ProductCard;
