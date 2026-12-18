import { useEffect, useState } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { fetchProductById } from '../api/client';
import { useCartContext } from '../context/CartContext';
import { formatPrice, formatRating } from '../utils/formatters';
import { ErrorState, Loader } from '../components/StatusView/StatusView';
import styles from './ProductDetailsPage.module.css';

function ProductDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const { addToCart } = useCartContext();

  const initialProduct = location.state?.product ?? null;
  const [product, setProduct] = useState(initialProduct);
  const [status, setStatus] = useState(initialProduct ? 'success' : 'loading');
  const [error, setError] = useState('');
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    setStatus('loading');
    setError('');

    fetchProductById(id, { signal: controller.signal })
      .then((data) => {
        setProduct(data);
        setStatus('success');
      })
      .catch((err) => {
        if (err.name === 'AbortError') return;
        setProduct(null);
        setError(err.message || 'Не удалось загрузить карточку товара.');
        setStatus('error');
      });

    return () => controller.abort();
  }, [id, reloadKey]);
//
  const handleBack = () => {
    if (location.state?.from) {
      navigate(location.state.from);
      return;
    }
    if (window.history.length > 1) {
      navigate(-1);
    } else {
      navigate('/');
    }
  };
//
  const handleImageError = (e) => {
    e.currentTarget.onerror = null;
    e.currentTarget.src = '/placeholder.svg';
  };

  return (
    <section className={styles.page}>
      <button type="button" className={styles.backBtn} onClick={handleBack}>
        Назад к каталогу
      </button>

      {status === 'loading' && !product && <Loader message="Загружаем карточку товара..." />}

      {status === 'error' && (
        <ErrorState message={error} onRetry={() => setReloadKey((k) => k + 1)} />
      )}

      {product && (
        <article className={styles.layout}>
          <div className={styles.media}>
            <img
              src={product.image || '/placeholder.svg'}
              alt={product.title}
              className={styles.image}
              onError={handleImageError}
            />
          </div>

          <div className={styles.info}>
            <h1 className={styles.title}>{product.title}</h1>

            <div className={styles.meta}>
              <span>Категория: {product.category}</span>
              <span>Рейтинг: {formatRating(product.rating)}</span>
              <span>{product.inStock ? 'В наличии' : 'Под заказ'}</span>
            </div>

            <p className={styles.description}>{product.description}</p>

            <div className={styles.price}>{formatPrice(product.price)}</div>

            <div className={styles.actions}>
              <button
                type="button"
                className={styles.primaryBtn}
                disabled={!product.inStock}
                onClick={() => addToCart(product)}
              >
                {product.inStock ? 'Добавить в корзину' : 'Нет в наличии'}
              </button>
            </div>
          </div>
        </article>
      )}
    </section>
  );
}

export default ProductDetailsPage;
