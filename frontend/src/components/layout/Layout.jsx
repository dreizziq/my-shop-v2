import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { useCart } from '../../hooks/useCart'
import { useFavorites } from '../../hooks/useFavorites'
import { useNotificationsSocket } from '../../hooks/useNotificationsSocket'
import { useTheme } from '../../hooks/useTheme'
import { clearAuth, getToken } from '../../services/api'
import styles from './Layout.module.css'

export default function Layout() {
  const { count } = useCart()
  const { favoriteIds } = useFavorites()
  const { theme, toggleTheme } = useTheme()
  const navigate = useNavigate()
  const token = getToken()
  const [isAdminMenuOpen, setAdminMenuOpen] = useState(true)
  useNotificationsSocket()

  function handleLogout() {
    clearAuth()
    navigate('/login')
  }

  return (
    <div className={styles.shell}>
      <header className={styles.header}>
        <NavLink to="/" className={styles.logo}>
          My Shop
        </NavLink>

        <div className={styles.navArea}>
          <nav className={styles.nav} aria-label="Основная навигация">
            <NavLink to="/" className={({ isActive }) => (isActive ? styles.active : undefined)} end>
              Главная
            </NavLink>
            <NavLink to="/products" className={({ isActive }) => (isActive ? styles.active : undefined)}>
              Каталог
            </NavLink>
            <NavLink to="/favorites" className={({ isActive }) => (isActive ? styles.active : undefined)}>
              Избранное <span className={styles.badge}>{favoriteIds.length}</span>
            </NavLink>
            <NavLink to="/cart" className={({ isActive }) => (isActive ? styles.active : undefined)}>
              Корзина <span className={styles.badge}>{count}</span>
            </NavLink>
            {token ? (
              <>
                <NavLink to="/profile" className={({ isActive }) => (isActive ? styles.active : undefined)}>
                  Профиль
                </NavLink>
                <button type="button" className={styles.authButton} onClick={handleLogout}>
                  Выйти
                </button>
              </>
            ) : (
              <NavLink to="/login" className={({ isActive }) => (isActive ? styles.active : undefined)}>
                Войти
              </NavLink>
            )}
            <button className={styles.themeButton} type="button" onClick={toggleTheme}>
              {theme === 'dark' ? 'Светлая' : 'Темная'}
            </button>
          </nav>

          {token && (
            <nav className={styles.adminMenu} aria-label="Управление товарами">
              <div className={styles.adminMenuHeader}>
                <p>Меню управления</p>
                <button
                  type="button"
                  className={styles.adminToggle}
                  onClick={() => setAdminMenuOpen((current) => !current)}
                  aria-label={isAdminMenuOpen ? "Свернуть меню управления" : "Развернуть меню управления"}
                  title={isAdminMenuOpen ? "Свернуть" : "Развернуть"}
                >
                  {isAdminMenuOpen ? '−' : '+'}
                </button>
              </div>

              {isAdminMenuOpen && (
                <NavLink to="/admin-products" className={({ isActive }) => (isActive ? styles.active : undefined)}>
                  Редактирование товаров
                </NavLink>
              )}
            </nav>
          )}
        </div>
      </header>

      <main className={styles.main}>
        <Outlet />
      </main>

      <footer className={styles.footer}>
        <p>My Shop, 2026. Учебный React-проект интернет-магазина.</p>
      </footer>
    </div>
  )
}
