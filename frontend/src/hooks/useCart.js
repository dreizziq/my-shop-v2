import { useContext } from 'react'
import { CartContext } from '../context/cartStore'

export function useCart() {
  return useContext(CartContext)
}
