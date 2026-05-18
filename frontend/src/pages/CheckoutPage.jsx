import { useState } from 'react'
import { Link } from 'react-router-dom'
import Button from '../components/ui/Button'
import EmptyState from '../components/ui/EmptyState'
import { useCart } from '../hooks/useCart'
import { useToast } from '../hooks/useToast'
import { createOrder, getToken } from '../services/api'
import styles from './CheckoutPage.module.css'

function saveLocalOrder(order) {
  const orders = JSON.parse(localStorage.getItem('orders') || '[]')
  localStorage.setItem('orders', JSON.stringify([order, ...orders]))
}

export default function CheckoutPage() {
  const { items, total, clearCart } = useCart()
  const { showToast } = useToast()
  const [submitted, setSubmitted] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const token = getToken()

  async function handleSubmit(event) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const name = formData.get('name')
    const email = formData.get('email')
    const orderDraft = {
      total,
      items,
      customer: { name, email },
    }

    try {
      setSubmitting(true)
      localStorage.setItem('profile', JSON.stringify({ name, email }))
      const savedOrder = await createOrder(orderDraft)
      saveLocalOrder(savedOrder)
      setSubmitted(true)
      clearCart()
      showToast('Заказ отправлен на сервер')
    } catch {
      const fallbackOrder = {
        ...orderDraft,
        id: Date.now(),
        date: new Date().toLocaleString('ru-RU'),
      }
      saveLocalOrder(fallbackOrder)
      setSubmitted(true)
      clearCart()
      showToast('Сервер недоступен, заказ сохранен локально', 'info')
    } finally {
      setSubmitting(false)
    }
  }

  if (submitted) {
    return (
      <section className="page">
        <EmptyState
          title="Заказ оформлен"
          message="Заказ сохранен в истории профиля. Если бэкенд запущен, он также записан на сервер."
          actionText="Открыть профиль"
          actionTo="/profile"
        />
      </section>
    )
  }

  if (items.length === 0) {
    return (
      <section className="page">
        <EmptyState
          title="Корзина пуста"
          message="Для оформления заказа сначала добавьте хотя бы один товар."
          actionText="Выбрать товары"
          actionTo="/products"
        />
      </section>
    )
  }

  if (!token) {
    return (
      <section className="page">
        <EmptyState
          title="Нужна авторизация"
          message="Оформление заказа отправляется в Django API, поэтому сначала нужно войти или зарегистрироваться."
          actionText="Войти"
          actionTo="/login"
        />
      </section>
    )
  }

  return (
    <section className="page">
      <div className="pageHeader">
        <div>
          <h1>Оформление заказа</h1>
          <p>Заполните контактные данные. Заказ будет отправлен на локальный Node.js API.</p>
        </div>
      </div>

      <div className={styles.layout}>
        <form className={styles.form} onSubmit={handleSubmit}>
          <label>
            Имя
            <input name="name" minLength="2" placeholder="Иван" required />
          </label>
          <label>
            Email
            <input name="email" type="email" placeholder="ivan@example.com" required />
          </label>
          <label>
            Телефон
            <input name="phone" type="tel" placeholder="+7 999 000-00-00" required />
          </label>
          <label>
            Адрес доставки
            <textarea name="address" rows="4" placeholder="Город, улица, дом, квартира" required />
          </label>
          <Button type="submit" disabled={submitting}>
            {submitting ? 'Отправляем...' : 'Подтвердить заказ'}
          </Button>
        </form>

        <aside className={styles.summary}>
          <h2>Ваш заказ</h2>
          {items.map((item) => (
            <div key={item.id}>
              <span>
                {item.title} × {item.quantity}
              </span>
              <strong>${item.price * item.quantity}</strong>
            </div>
          ))}
          <div className={styles.total}>
            <span>Итого</span>
            <strong>${total}</strong>
          </div>
          <Link to="/cart">Вернуться в корзину</Link>
        </aside>
      </div>
    </section>
  )
}
