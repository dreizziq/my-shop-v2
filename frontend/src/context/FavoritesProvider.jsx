import { useEffect, useMemo, useState } from 'react'
import { FavoritesContext } from './favoritesStore'

function getSavedFavorites() {
  return JSON.parse(localStorage.getItem('favorites') || '[]')
}

export function FavoritesProvider({ children }) {
  const [favoriteIds, setFavoriteIds] = useState(getSavedFavorites)

  useEffect(() => {
    localStorage.setItem('favorites', JSON.stringify(favoriteIds))
  }, [favoriteIds])

  const value = useMemo(() => ({
    favoriteIds,
    isFavorite: (id) => favoriteIds.includes(id),
    toggleFavorite: (id) => {
      setFavoriteIds((current) => (
        current.includes(id)
          ? current.filter((favoriteId) => favoriteId !== id)
          : [...current, id]
      ))
    },
  }), [favoriteIds])

  return (
    <FavoritesContext.Provider value={value}>
      {children}
    </FavoritesContext.Provider>
  )
}
