import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import EmptyState from '../components/ui/EmptyState'
import Loader from '../components/ui/Loader'
import { clearAuth, getOrders, getToken } from '../services/api'
import styles from './ProfilePage.module.css'

function getProfile() {
  return JSON.parse(localStorage.getItem('profile') || 'null')
}

function getLocalOrders() {
  return JSON.parse(localStorage.getItem('orders') || '[]')
}

export default function ProfilePage() {
  const profile = useMemo(() => getProfile(), [])
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(Boolean(profile))
  const token = getToken()

  useEffect(() => {
    if (!profile) return

    async function loadOrders() {
      try {
        const serverOrders = await getOrders()
        const localOrders = getLocalOrders()
        const mergedOrders = [...serverOrders, ...localOrders]
        const uniqueOrders = Array.from(new Map(mergedOrders.map((order) => [order.id, order])).values())
        setOrders(uniqueOrders)
      } catch {
        setOrders(getLocalOrders())
      } finally {
        setLoading(false)
      }
    }

    loadOrders()
  }, [profile])

  if (!profile || !token) {
    return (
      <section className="page">
        <EmptyState
          title="Вы еще не вошли"
          message="Авторизуйтесь в демонстрационном режиме, чтобы увидеть профиль и историю заказов."
          actionText="Перейти ко входу"
          actionTo="/login"
        />
      </section>
    )
  }

  function handleLogout() {
    clearAuth()
    window.location.href = '/login'
  }

  return (
    <section className="page">
      <div className="pageHeader">
        <div>
          <h1>Профиль</h1>
        </div>
      </div>

      <div className={styles.layout}>
        <aside className={styles.card}>
          <h2>{profile.name}</h2>
          <p>{profile.email}</p>
          <Link to="/products">К покупкам</Link>
          <button type="button" onClick={handleLogout}>Выйти</button>
        </aside>

        <section className={styles.orders}>
          <h2>История заказов</h2>

          {loading && <Loader text="Загружаем заказы..." />}

          {!loading && orders.length > 0 && (
            <div className={styles.orderList}>
              {orders.map((order) => (
                <article className={styles.order} key={order.id}>
                  <div>
                    <h3>Заказ #{order.id}</h3>
                    <p>{order.date}</p>
                  </div>
                  <strong>${order.total}</strong>
                  <ul>
                    {order.items.map((item) => (
                      <li key={item.id}>
                        {item.title} × {item.quantity}
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          )}

          {!loading && orders.length === 0 && (
            <p className={styles.emptyOrders}>Заказов пока нет. Оформите первую покупку, и она появится здесь.</p>
          )}
        </section>
      </div>
    </section>
  )
}
