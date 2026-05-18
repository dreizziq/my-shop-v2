import { Link, useNavigate, useParams } from 'react-router-dom'
import Button from '../components/ui/Button'
import ErrorState from '../components/ui/ErrorState'
import Loader from '../components/ui/Loader'
import { useCart } from '../hooks/useCart'
import { useFavorites } from '../hooks/useFavorites'
import { useProduct } from '../hooks/useProduct'
import { useToast } from '../hooks/useToast'
import styles from './ProductPage.module.css'

export default function ProductPage() {
  const { id } = useParams()
  const { data, loading, error } = useProduct(id)
  const { addItem } = useCart()
  const { isFavorite, toggleFavorite } = useFavorites()
  const { showToast } = useToast()
  const navigate = useNavigate()

  if (loading) return <Loader text="Загружаем товар..." />
  if (error) return <ErrorState title="Товар не найден" message={error} />

  const favorite = isFavorite(data.id)

  function handleAddToCart() {
    addItem(data)
    showToast(`${data.title} добавлен в корзину`)
  }

  function handleToggleFavorite() {
    toggleFavorite(data.id)
    showToast(favorite ? 'Товар удален из избранного' : 'Товар добавлен в избранное', 'info')
  }

  return (
    <section className="page">
      <button className={styles.back} type="button" onClick={() => navigate(-1)}>
        ← Назад
      </button>

      <article className={styles.product}>
        <div className={styles.gallery}>
          <img src={data.thumbnail} alt={data.title} />
        </div>

        <div className={styles.info}>
          <p className={styles.category}>{data.category}</p>
          <h1>{data.title}</h1>
          <p className={styles.description}>{data.description}</p>

          <dl className={styles.details}>
            <div>
              <dt>Бренд</dt>
              <dd>{data.brand}</dd>
            </div>
            <div>
              <dt>Рейтинг</dt>
              <dd>★ {data.rating}</dd>
            </div>
            <div>
              <dt>В наличии</dt>
              <dd>{data.stock} шт.</dd>
            </div>
          </dl>

          <div className={styles.buy}>
            <span>${data.price}</span>
            <Button type="button" onClick={handleAddToCart}>
              Добавить в корзину
            </Button>
          </div>

          <button className={styles.favoriteButton} type="button" onClick={handleToggleFavorite}>
            {favorite ? 'Убрать из избранного' : 'Добавить в избранное'}
          </button>

          <Link className={styles.cartLink} to="/cart">
            Перейти к корзине
          </Link>
        </div>
      </article>
    </section>
  )
}
