import styles from './StatusView.module.css';

export function Loader({ message = 'Загрузка каталога...' }) {
  return (
    <div className={styles.box} role="status" aria-live="polite">
      <span className={styles.spinner} aria-hidden="true" />
      <p className={styles.text}>{message}</p>
    </div>
  );
}

export function ErrorState({ message = 'Не удалось загрузить данные.', onRetry }) {
  return (
    <div className={`${styles.box} ${styles.errorBox}`} role="alert">
      <h2 className={styles.title}>Ошибка загрузки</h2>
      <p className={styles.text}>{message}</p>
      {onRetry && (
        <button type="button" className={styles.retryBtn} onClick={onRetry}>
          Повторить запрос
        </button>
      )}
    </div>
  );
}

export function EmptyState({ title = 'Ничего не найдено', message = 'Попробуйте изменить параметры поиска или фильтров.' }) {
  return (
    <div className={styles.box}>
      <h2 className={styles.title}>{title}</h2>
      <p className={styles.text}>{message}</p>
    </div>
  );
}
