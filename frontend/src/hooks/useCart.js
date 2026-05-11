import { useSelector, useDispatch } from 'react-redux'
import { addToCart, removeFromCart, updateQuantity, clearCart, toggleCart, openCart, closeCart, selectCartTotal, selectCartCount } from '../store/slices/cartSlice.js'
import toast from 'react-hot-toast'

export const useCart = () => {
  const dispatch = useDispatch()
  const { items, isOpen } = useSelector(s => s.cart)
  const total = useSelector(selectCartTotal)
  const count = useSelector(selectCartCount)

  const add = (product) => {
    dispatch(addToCart(product))
    toast.success(`${product.name} added to cart!`)
  }
  const remove = (id) => dispatch(removeFromCart(id))
  const update = (id, quantity) => dispatch(updateQuantity({ id, quantity }))
  const clear = () => dispatch(clearCart())

  return { items, isOpen, total, count, add, remove, update, clear, toggleCart: () => dispatch(toggleCart()), openCart: () => dispatch(openCart()), closeCart: () => dispatch(closeCart()) }
}
