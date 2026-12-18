import { Link, NavLink, Outlet } from 'react-router-dom';
import { useCartContext } from '../../context/CartContext';
import { formatPrice } from '../../utils/formatters';
import styles from './Layout.module.css';

function Layout() {
  const { totalItems, cartTotals } = useCartContext();

  const getNavClass = ({ isActive }) =>
    isActive ? `${styles.navLink} ${styles.navLinkActive}` : styles.navLink;

  return (
    <div className={styles.shell}>
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <Link to="/" className={styles.brand}>
            Core<span className={styles.brandAccent}>Rig</span>
          </Link>
          <nav className={styles.nav} aria-label="Основная навигация">
            <NavLink to="/" end className={getNavClass}>
              Каталог
            </NavLink>
            <NavLink to="/cart" className={getNavClass}>
              Корзина ({totalItems})
            </NavLink>
            <NavLink to="/checkout" className={getNavClass}>
              Оформление
            </NavLink>
          </nav>
        </div>
      </header>

      <aside className={styles.sidebar} aria-label="Сводка корзины и условия">
        <section className={styles.sideBlock}>
          <h2 className={styles.sideTitle}>Сборка в корзине</h2>
          <div className={styles.sideRow}>
            <span className={styles.sideLabel}>Позиций</span>
            <span className={styles.sideValue}>{totalItems} шт.</span>
          </div>
          <div className={styles.sideRow}>
            <span className={styles.sideLabel}>Итого с НДС</span>
            <span className={styles.sideValue}>{formatPrice(cartTotals.total)}</span>
          </div>
          <Link to="/cart" className={styles.sideLink}>
            Перейти в корзину
          </Link>
        </section>

        <section className={styles.sideBlock}>
          <h2 className={styles.sideTitle}>Выгода при сборке</h2>
          <p className={styles.sideText}>
            Скидка 10% действует автоматически при заказе от 100 000 ₽ или по промокоду CORE10 в корзине.
          </p>
        </section>
      </aside>

      <main className={styles.main}>
        <Outlet />
      </main>

      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <span>CoreRig. Комплектующие для игровых и рабочих систем.</span>
          <span>Гарантия производителя и проверка совместимости.</span>
        </div>
      </footer>
    </div>
  );
}

export default Layout;
