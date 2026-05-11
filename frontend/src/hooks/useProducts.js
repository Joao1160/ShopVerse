import { useSelector, useDispatch } from 'react-redux'
import {
  browseProducts, fetchMyProducts, fetchProductById,
  createProduct, updateProduct, deleteProduct,
  adminFetchProducts, adminUpdateProductStatus,
  setFilters, clearFilters, clearCurrent,
} from '../store/slices/productsSlice.js'

export const useProducts = () => {
  const dispatch = useDispatch()
  const { browsed, mine, current, adminList, filters, loading, error } = useSelector(s => s.products)

  return {
    // state
    browsed, mine, current, adminList, filters, loading, error,

    // public
    browse:      (f)         => dispatch(browseProducts(f ?? filters)),

    // vendor
    fetchMine:   ()          => dispatch(fetchMyProducts()),
    fetchOne:    (id)        => dispatch(fetchProductById(id)),
    create:      (data)      => dispatch(createProduct(data)),
    update:      (id, data)  => dispatch(updateProduct({ id, data })),
    remove:      (id)        => dispatch(deleteProduct(id)),

    // admin
    adminFetch:  (status)    => dispatch(adminFetchProducts(status)),
    adminAction: (id, action)=> dispatch(adminUpdateProductStatus({ id, action })),

    // filters
    setFilters:  (f)         => dispatch(setFilters(f)),
    clearFilters:()          => dispatch(clearFilters()),
    clearCurrent:()          => dispatch(clearCurrent()),
  }
}
