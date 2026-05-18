import ProductCard from '../components/product/ProductCard'
import EmptyState from '../components/ui/EmptyState'
import { useFavorites } from '../hooks/useFavorites'
import { mockProducts } from '../services/mockData'
import styles from './FavoritesPage.module.css'

export default function FavoritesPage() {
  const { favoriteIds } = useFavorites()
  const products = mockProducts.filter((product) => favoriteIds.includes(product.id))

  return (
    <section className="page">
      <div className="pageHeader">
        <div>
          <h1>Избранное</h1>
          <p>Сохраняйте товары, к которым хотите вернуться позже.</p>
        </div>
      </div>

      {products.length > 0 ? (
        <div className={styles.grid}>
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <EmptyState
          title="В избранном пока пусто"
          message="Нажмите на сердечко в карточке товара, чтобы сохранить его здесь."
          actionText="Открыть каталог"
          actionTo="/products"
        />
      )}
    </section>
  )
}
