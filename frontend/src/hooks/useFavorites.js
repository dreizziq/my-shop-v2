import { useContext } from 'react'
import { FavoritesContext } from '../context/favoritesStore'

export function useFavorites() {
  return useContext(FavoritesContext)
}
