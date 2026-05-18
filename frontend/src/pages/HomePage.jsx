import { Link } from 'react-router-dom'
import ProductCard from '../components/product/ProductCard'
import ProductSkeleton from '../components/product/ProductSkeleton'
import ErrorState from '../components/ui/ErrorState'
import { useProducts } from '../hooks/useProducts'
import heroImage from '../assets/hero.png'
import styles from './HomePage.module.css'

export default function HomePage() {
  const { data, loading, error } = useProducts()
  const featured = data.slice(0, 4)

  return (
    <>
      <section className={styles.hero}>
        <div className={styles.heroText}>
          <p className={styles.kicker}>React интернет-магазин</p>
          <h1>Товары для учебы, работы и повседневной жизни</h1>
          <p>
            Каталог с фильтрами, карточками товаров, корзиной, избранным, историей заказов и темной темой.
          </p>
          <Link to="/products" className={styles.cta}>
            Перейти в каталог
          </Link>
        </div>
        <img src={heroImage} alt="Витрина интернет-магазина" />
      </section>

      <section className="page">
        <div className="pageHeader">
          <div>
            <h2>Популярные товары</h2>
            <p>Несколько позиций из каталога, чтобы быстро перейти к покупкам.</p>
          </div>
          <Link to="/products" className={styles.catalogLink}>
            Смотреть все
          </Link>
        </div>

        {loading && <ProductSkeleton />}
        {error && <ErrorState message={error} />}

        {!loading && !error && (
          <div className={styles.grid}>
            {featured.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>
    </>
  )
}
