import { useEffect, useState } from 'react'
import Button from '../components/ui/Button'
import EmptyState from '../components/ui/EmptyState'
import Loader from '../components/ui/Loader'
import { useToast } from '../hooks/useToast'
import { createProduct, deleteProduct, getProducts, getToken, updateProduct } from '../services/api'
import styles from './AdminProductsPage.module.css'

const emptyForm = {
  title: '',
  category: 'smartphones',
  price: 100,
  image: 'iphone-15-pro.png',
  description: '',
  rating: 4.5,
  stock: 1,
  brand: '',
}

export default function AdminProductsPage() {
  const [products, setProducts] = useState([])
  const [form, setForm] = useState(emptyForm)
  const [editingId, setEditingId] = useState(null)
  const [loading, setLoading] = useState(true)
  const { showToast } = useToast()
  const token = getToken()

  async function refreshProducts() {
    const data = await getProducts()
    setProducts(data)
  }

  useEffect(() => {
    let ignore = false

    getProducts().then((data) => {
      if (!ignore) {
        setProducts(data)
        setLoading(false)
      }
    })

    return () => {
      ignore = true
    }
  }, [])

  function handleChange(event) {
    const { name, value } = event.target
    setForm((current) => ({
      ...current,
      [name]: ['price', 'rating', 'stock'].includes(name) ? Number(value) : value,
    }))
  }

  function startEdit(product) {
    setEditingId(product.id)
    setForm({
      title: product.title,
      category: product.category,
      price: product.price,
      image: product.image || 'iphone-15-pro.png',
      description: product.description,
      rating: product.rating,
      stock: product.stock,
      brand: product.brand,
    })
  }

  async function handleSubmit(event) {
    event.preventDefault()

    try {
      if (editingId) {
        await updateProduct(editingId, form)
        showToast('Товар обновлен')
      } else {
        await createProduct(form)
        showToast('Товар создан')
      }

      setForm(emptyForm)
      setEditingId(null)
      refreshProducts()
    } catch (error) {
      showToast(error.message, 'info')
    }
  }

  async function handleDelete(id) {
    try {
      await deleteProduct(id)
      showToast('Товар удален')
      refreshProducts()
    } catch (error) {
      showToast(error.message, 'info')
    }
  }

  if (!token) {
    return (
      <section className="page">
        <EmptyState
          title="Нужна авторизация"
          message="CRUD товаров доступен только авторизованному пользователю с токеном."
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
          <h1>Редактор товаров</h1>
          <p>Создание, редактирование и удаление товаров</p>
        </div>
      </div>

      <div className={styles.layout}>
        <form className={styles.form} onSubmit={handleSubmit}>
          <label>
            Название
            <input name="title" value={form.title} onChange={handleChange} required />
          </label>
          <label>
            Категория
            <input name="category" value={form.category} onChange={handleChange} required />
          </label>
          <label>
            Бренд
            <input name="brand" value={form.brand} onChange={handleChange} required />
          </label>
          <label>
            Цена
            <input name="price" type="number" value={form.price} onChange={handleChange} required />
          </label>
          <label>
            Рейтинг
            <input name="rating" type="number" step="0.1" value={form.rating} onChange={handleChange} required />
          </label>
          <label>
            Остаток
            <input name="stock" type="number" value={form.stock} onChange={handleChange} required />
          </label>
          <label>
            Файл картинки
            <input name="image" value={form.image} onChange={handleChange} required />
          </label>
          <label className={styles.full}>
            Описание
            <textarea name="description" value={form.description} onChange={handleChange} required />
          </label>
          <Button type="submit">{editingId ? 'Сохранить товар' : 'Создать товар'}</Button>
        </form>

        <div className={styles.list}>
          {loading && <Loader text="Загружаем товары..." />}
          {!loading && products.map((product) => (
            <article className={styles.item} key={product.id}>
              <img src={product.thumbnail} alt={product.title} />
              <div>
                <h2>{product.title}</h2>
                <p>{product.category} · ${product.price}</p>
              </div>
              <Button type="button" variant="secondary" onClick={() => startEdit(product)}>
                Править
              </Button>
              <Button type="button" variant="danger" onClick={() => handleDelete(product.id)}>
                Удалить
              </Button>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
