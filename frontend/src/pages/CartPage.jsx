import { Link } from 'react-router-dom'
import Button from '../components/ui/Button'
import EmptyState from '../components/ui/EmptyState'
import { useCart } from '../hooks/useCart'
import { useToast } from '../hooks/useToast'
import { mockProducts } from '../services/mockData'
import styles from './CartPage.module.css'

export default function CartPage() {
  const { items, removeItem, updateQuantity, clearCart, total } = useCart()
  const { showToast } = useToast()

  function handleClearCart() {
    clearCart()
    showToast('Корзина очищена', 'info')
  }

  if (items.length === 0) {
    return (
      <section className="page">
        <EmptyState
          title="Корзина пуста"
          message="Добавьте товары из каталога, а затем оформите учебный заказ."
          actionText="Перейти в каталог"
          actionTo="/products"
        />
      </section>
    )
  }

  return (
    <section className="page">
      <div className="pageHeader">
        <div>
          <h1>Корзина</h1>
          <p>Меняйте количество, удаляйте товары и переходите к оформлению заказа.</p>
        </div>
        <Button type="button" variant="ghost" onClick={handleClearCart}>
          Очистить
        </Button>
      </div>

      <div className={styles.layout}>
        <div className={styles.items}>
          {items.map((item) => {
            const product = mockProducts.find((currentProduct) => currentProduct.id === item.id) || item

            return (
              <article className={styles.item} key={item.id}>
                <img
                  src={product.thumbnail}
                  alt={product.title}
                  onError={(event) => {
                    event.currentTarget.src = '/favicon.svg'
                  }}
                />
                <div className={styles.itemInfo}>
                  <h2>{product.title}</h2>
                  <p>{product.category}</p>
                  <strong>${product.price}</strong>
                </div>
                <div className={styles.qty}>
                  <Button type="button" variant="secondary" onClick={() => updateQuantity(item.id, item.quantity - 1)}>
                    -
                  </Button>
                  <span>{item.quantity}</span>
                  <Button type="button" variant="secondary" onClick={() => updateQuantity(item.id, item.quantity + 1)}>
                    +
                  </Button>
                </div>
                <Button type="button" variant="danger" onClick={() => removeItem(item.id)}>
                  Удалить
                </Button>
              </article>
            )
          })}
        </div>

        <aside className={styles.summary}>
          <h2>Итого</h2>
          <div>
            <span>Товары</span>
            <strong>${total}</strong>
          </div>
          <div>
            <span>Доставка</span>
            <strong>Бесплатно</strong>
          </div>
          <Link to="/checkout">Оформить заказ</Link>
        </aside>
      </div>
    </section>
  )
}
