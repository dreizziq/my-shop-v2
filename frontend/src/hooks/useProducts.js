import { useEffect, useState } from 'react'
import { getProducts } from '../services/api'

export function useProducts() {
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let ignore = false

    async function loadProducts() {
      try {
        setLoading(true)
        setError(null)
        const products = await getProducts()

        if (!ignore) {
          setData(products)
        }
      } catch (err) {
        if (!ignore) {
          setError(err.message || 'Не удалось загрузить товары')
        }
      } finally {
        if (!ignore) {
          setLoading(false)
        }
      }
    }

    loadProducts()

    return () => {
      ignore = true
    }
  }, [])

  return { data, loading, error }
}
