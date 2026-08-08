import type { RootState } from './index'

export const selectUser = (state: RootState) => state.auth.user
export const selectAuthReady = (state: RootState) => state.auth.ready
export const selectAuthLoading = (state: RootState) => state.auth.loading
export const selectIsLoggedIn = (state: RootState) => state.auth.user !== null
export const selectIsVendor = (state: RootState) => state.auth.user?.role === 'vendor'

export const selectCartItems = (state: RootState) => state.cart.items
export const selectCartCount = (state: RootState) =>
  state.cart.items.reduce((sum, item) => sum + item.quantity, 0)
export const selectCartTotal = (state: RootState) =>
  state.cart.items.reduce((sum, item) => sum + item.price * item.quantity, 0)
