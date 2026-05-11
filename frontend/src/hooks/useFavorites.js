import { useSelector, useDispatch } from 'react-redux'
import { fetchFavorites, addFavorite, removeFavorite } from '../store/slices/favoritesSlice.js'

export const useFavorites = () => {
  const dispatch = useDispatch()
  const { items, loading } = useSelector(s => s.favorites)

  const isFav = (productId) =>
    items.some(i => (i.productId ?? i.id) === productId)

  return {
    items, loading, isFav,
    fetchAll: ()           => dispatch(fetchFavorites()),
    add:      (productId)  => dispatch(addFavorite(productId)),
    remove:   (productId)  => dispatch(removeFavorite(productId)),
    toggle:   (productId)  => isFav(productId)
      ? dispatch(removeFavorite(productId))
      : dispatch(addFavorite(productId)),
  }
}
