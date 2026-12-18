import { CATEGORIES } from '../../api/client';
import styles from './FilterBar.module.css';

function FilterBar({
  searchQuery,
  onSearchChange,
  category,
  onCategoryChange,
  minPrice,
  onMinPriceChange,
  maxPrice,
  onMaxPriceChange,
  inStockOnly,
  onInStockChange,
  priceErrors,
  onReset,
}) {
  return (
    <section className={styles.panel} aria-label="Поиск и фильтры каталога">
      <div className={styles.row}>
        <div className={`${styles.field} ${styles.searchField}`}>
          <label htmlFor="catalog-search" className={styles.label}>
            Поиск комплектующих
          </label>
          <input
            id="catalog-search"
            type="search"
            className={styles.input}
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Например, RTX 4080, Ryzen или DDR5"
          />
        </div>

        <div className={styles.field}>
          <label htmlFor="catalog-category" className={styles.label}>
            Категория
          </label>
          <select
            id="catalog-category"
            className={styles.select}
            value={category}
            onChange={(e) => onCategoryChange(e.target.value)}
          >
            <option value="">Все категории</option>
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        <div className={styles.field}>
          <label htmlFor="price-min" className={styles.label}>
            Цена от (₽)
          </label>
          <input
            id="price-min"
            type="number"
            min="0"
            className={`${styles.input} ${priceErrors.minPrice ? styles.inputInvalid : ''}`}
            value={minPrice}
            onChange={(e) => onMinPriceChange(e.target.value)}
            placeholder="0"
            aria-invalid={Boolean(priceErrors.minPrice)}
            aria-describedby={priceErrors.minPrice ? 'price-min-error' : undefined}
          />
          {priceErrors.minPrice && (
            <p id="price-min-error" className={styles.errorText} role="alert">
              {priceErrors.minPrice}
            </p>
          )}
        </div>

        <div className={styles.field}>
          <label htmlFor="price-max" className={styles.label}>
            Цена до (₽)
          </label>
          <input
            id="price-max"
            type="number"
            min="0"
            className={`${styles.input} ${priceErrors.maxPrice ? styles.inputInvalid : ''}`}
            value={maxPrice}
            onChange={(e) => onMaxPriceChange(e.target.value)}
            placeholder="150000"
            aria-invalid={Boolean(priceErrors.maxPrice)}
            aria-describedby={priceErrors.maxPrice ? 'price-max-error' : undefined}
          />
          {priceErrors.maxPrice && (
            <p id="price-max-error" className={styles.errorText} role="alert">
              {priceErrors.maxPrice}
            </p>
          )}
        </div>
      </div>

      <div className={styles.footerRow}>
        <label className={styles.checkboxLabel}>
          <input
            type="checkbox"
            className={styles.checkbox}
            checked={inStockOnly}
            onChange={(e) => onInStockChange(e.target.checked)}
          />
          Только в наличии
        </label>

        <button type="button" className={styles.resetBtn} onClick={onReset}>
          Сбросить фильтры
        </button>
      </div>
    </section>
  );
}

export default FilterBar;
