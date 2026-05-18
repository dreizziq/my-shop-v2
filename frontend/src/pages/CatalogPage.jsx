import { useMemo, useState } from 'react'
import ProductCard from '../components/product/ProductCard'
import ProductSkeleton from '../components/product/ProductSkeleton'
import ErrorState from '../components/ui/ErrorState'
import EmptyState from '../components/ui/EmptyState'
import { useProducts } from '../hooks/useProducts'
import { categoryLabels, mockCategories } from '../services/mockData'
import styles from './CatalogPage.module.css'

export default function CatalogPage() {
  const { data, loading, error } = useProducts()
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('all')
  const [sort, setSort] = useState('popular')
  const [minPrice, setMinPrice] = useState('')
  const [maxPrice, setMaxPrice] = useState('')

  const filteredProducts = useMemo(() => {
    return data
      .filter((product) => category === 'all' || product.category === category)
      .filter((product) => {
        const value = `${product.title} ${product.description} ${product.brand}`.toLowerCase()
        return value.includes(query.trim().toLowerCase())
      })
      .filter((product) => minPrice === '' || product.price >= Number(minPrice))
      .filter((product) => maxPrice === '' || product.price <= Number(maxPrice))
      .sort((a, b) => {
        if (sort === 'price-asc') return a.price - b.price
        if (sort === 'price-desc') return b.price - a.price
        if (sort === 'rating') return b.rating - a.rating
        return b.stock - a.stock
      })
  }, [category, data, maxPrice, minPrice, query, sort])

  if (loading) {
    return (
      <section className="page">
        <div className="pageHeader">
          <div>
            <h1>Каталог товаров</h1>
            <p>Загружаем витрину и подготавливаем карточки.</p>
          </div>
        </div>
        <ProductSkeleton count={8} />
      </section>
    )
  }

  if (error) return <ErrorState message={error} />

  return (
    <section className="page">
      <div className="pageHeader">
        <div>
          <h1>Каталог товаров</h1>
          <p>Ищите товары по названию, фильтруйте по категории, цене и сортируйте список под свою задачу.</p>
        </div>
        <span className={styles.counter}>{filteredProducts.length} товаров</span>
      </div>

      <form className={styles.filters}>
        <label>
          Поиск
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Например, iPhone"
            type="search"
          />
        </label>

        <label>
          Категория
          <select value={category} onChange={(event) => setCategory(event.target.value)}>
            <option value="all">{categoryLabels.all}</option>
            {mockCategories.map((item) => (
              <option key={item} value={item}>
                {categoryLabels[item]}
              </option>
            ))}
          </select>
        </label>

        <label>
          Цена от
          <input
            min="0"
            type="number"
            value={minPrice}
            onChange={(event) => setMinPrice(event.target.value)}
            placeholder="0"
          />
        </label>

        <label>
          Цена до
          <input
            min="0"
            type="number"
            value={maxPrice}
            onChange={(event) => setMaxPrice(event.target.value)}
            placeholder="2500"
          />
        </label>

        <label>
          Сортировка
          <select value={sort} onChange={(event) => setSort(event.target.value)}>
            <option value="popular">По наличию</option>
            <option value="rating">По рейтингу</option>
            <option value="price-asc">Сначала дешевле</option>
            <option value="price-desc">Сначала дороже</option>
          </select>
        </label>
      </form>

      {filteredProducts.length > 0 ? (
        <div className={styles.grid}>
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <EmptyState
          title="Ничего не найдено"
          message="Попробуйте изменить запрос, категорию или диапазон цены."
          actionText="Сбросить фильтры"
          actionTo="/products"
        />
      )}
    </section>
  )
}
