import { useEffect, useMemo, useState } from 'react';
import { fetchProducts } from '../api/client';
import { useDebounce } from '../hooks/useDebounce';
import { useCartContext } from '../context/CartContext';
import { validatePriceRange } from '../utils/validators';
import FilterBar from '../components/FilterBar/FilterBar';
import ProductCard from '../components/ProductCard/ProductCard';
import { EmptyState, ErrorState, Loader } from '../components/StatusView/StatusView';
import styles from './HomePage.module.css';

function HomePage() {
  const { addToCart } = useCartContext();

  const [searchQuery, setSearchQuery] = useState('');
  const [category, setCategory] = useState('');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [inStockOnly, setInStockOnly] = useState(false);

  const [products, setProducts] = useState([]);
  const [status, setStatus] = useState('idle');
  const [error, setError] = useState('');
  const [reloadKey, setReloadKey] = useState(0);

  const trimmedQuery = searchQuery.trim();
  const debouncedQuery = useDebounce(trimmedQuery, 300);
//
  useEffect(() => {
    const controller = new AbortController();
    setStatus('loading');
    setError('');

    fetchProducts({ query: debouncedQuery, signal: controller.signal })
      .then((data) => {
        setProducts(data);
        setStatus('success');
      })
      .catch((err) => {
        if (err.name === 'AbortError') return;
        setError(err.message || 'Не удалось загрузить каталог товаров.');
        setStatus('error');
      });

    return () => controller.abort();
  }, [debouncedQuery, reloadKey]);
//
  const priceErrors = useMemo(
    () => validatePriceRange(minPrice, maxPrice),
    [minPrice, maxPrice]
  );

  const hasPriceErrors = Object.keys(priceErrors).length > 0;

  const filteredProducts = useMemo(() => {
    return products.filter((item) => {
      if (category && item.category !== category) return false;
      if (inStockOnly && !item.inStock) return false;
      if (!hasPriceErrors) {
        if (minPrice !== '' && item.price < Number(minPrice)) return false;
        if (maxPrice !== '' && item.price > Number(maxPrice)) return false;
      }
      return true;
    });
  }, [products, category, inStockOnly, minPrice, maxPrice, hasPriceErrors]);

  const handleReset = () => {
    setSearchQuery('');
    setCategory('');
    setMinPrice('');
    setMaxPrice('');
    setInStockOnly(false);
  };

  return (
    <section className={styles.page}>
      <div className={styles.header}>
        <h1 className={styles.title}>Комплектующие для сборки ПК</h1>
        <p className={styles.subtitle}>
          Подберите видеокарту, процессор, память и охлаждение с быстрым поиском и проверкой наличия.
        </p>
      </div>

      <FilterBar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        category={category}
        onCategoryChange={setCategory}
        minPrice={minPrice}
        onMinPriceChange={setMinPrice}
        maxPrice={maxPrice}
        onMaxPriceChange={setMaxPrice}
        inStockOnly={inStockOnly}
        onInStockChange={setInStockOnly}
        priceErrors={priceErrors}
        onReset={handleReset}
      />

      {status === 'loading' && <Loader message="Загружаем позиции каталога..." />}

      {status === 'error' && (
        <ErrorState message={error} onRetry={() => setReloadKey((k) => k + 1)} />
      )}

      {status === 'success' && filteredProducts.length === 0 && (
        <EmptyState
          title="Позиции не найдены"
          message="Измените запрос или сбросьте фильтры, чтобы увидеть весь каталог."
        />
      )}

      {status === 'success' && filteredProducts.length > 0 && (
        <>
          <p className={styles.countRow}>
            Показано позиций: {filteredProducts.length}
          </p>
          <div className={styles.grid}>
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={addToCart}
              />
            ))}
          </div>
        </>
      )}
    </section>
  );
}

export default HomePage;
