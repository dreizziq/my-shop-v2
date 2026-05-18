import { Link } from 'react-router-dom'
import { useCart } from '../../hooks/useCart'
import { useFavorites } from '../../hooks/useFavorites'
import { useToast } from '../../hooks/useToast'
import Button from '../ui/Button'
import styles from './ProductCard.module.css'

export default function ProductCard({ product }) {
  const { addItem } = useCart()
  const { isFavorite, toggleFavorite } = useFavorites()
  const { showToast } = useToast()
  const favorite = isFavorite(product.id)

  function handleAddToCart() {
    addItem(product)
    showToast(`${product.title} добавлен в корзину`)
  }

  function handleToggleFavorite() {
    toggleFavorite(product.id)
    showToast(favorite ? 'Товар удален из избранного' : 'Товар добавлен в избранное', 'info')
  }

  return (
    <article className={styles.card}>
      <Link to={`/products/${product.id}`} className={styles.imageLink} aria-label={`Открыть ${product.title}`}>
        <img
          src={product.thumbnail}
          alt={product.title}
          onError={(event) => {
            event.currentTarget.src = '/favicon.svg'
          }}
        />
        <span className={styles.photoLabel}>{product.brand}</span>
      </Link>

      <button
        className={`${styles.favorite} ${favorite ? styles.favoriteActive : ''}`}
        type="button"
        onClick={handleToggleFavorite}
        aria-label={favorite ? 'Удалить из избранного' : 'Добавить в избранное'}
      >
        ♥
      </button>

      <div className={styles.body}>
        <div>
          <p className={styles.category}>{product.category}</p>
          <h3>{product.title}</h3>
          <p className={styles.description}>{product.description}</p>
        </div>

        <div className={styles.meta}>
          <span className={styles.price}>${product.price}</span>
          <span className={styles.rating}>★ {product.rating}</span>
        </div>

        <div className={styles.actions}>
          <Link to={`/products/${product.id}`} className={styles.more}>
            Подробнее
          </Link>
          <Button type="button" onClick={handleAddToCart}>
            В корзину
          </Button>
        </div>
      </div>
    </article>
  )
}
