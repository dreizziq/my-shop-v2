import { useEffect, useState } from 'react'
import { getProduct } from '../services/api'

export function useProduct(id) {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let ignore = false

    async function loadProduct() {
      try {
        setLoading(true)
        setError(null)
        const product = await getProduct(id)

        if (!ignore) {
          setData(product)
        }
      } catch (err) {
        if (!ignore) {
          setError(err.message || 'Не удалось загрузить товар')
        }
      } finally {
        if (!ignore) {
          setLoading(false)
        }
      }
    }

    loadProduct()

    return () => {
      ignore = true
    }
  }, [id])

  return { data, loading, error }
}
