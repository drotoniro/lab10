import { Link } from 'react-router-dom';
import styles from './NotFoundPage.module.css';

function NotFoundPage() {
  return (
    <section className={styles.box}>
      <h1 className={styles.title}>404</h1>
      <p className={styles.text}>Запрошенная страница не найдена или была перемещена.</p>
      <Link to="/" className={styles.link}>
        Вернуться в каталог
      </Link>
    </section>
  );
}

export default NotFoundPage;
