import { combineReducers, configureStore } from '@reduxjs/toolkit'
import {
  persistReducer,
  persistStore,
  FLUSH,
  PAUSE,
  PERSIST,
  PURGE,
  REGISTER,
  REHYDRATE,
} from 'redux-persist'
import { localStorageAdapter as storage } from './storage'
import authReducer from './authSlice'
import cartReducer from './cartSlice'

const rootReducer = combineReducers({
  auth: authReducer,
  cart: cartReducer,
})

/** Only the cart is persisted; the session itself is restored by Firebase Auth. */
const persistedReducer = persistReducer(
  { key: 'e-pharmacy', version: 1, storage, whitelist: ['cart'] },
  rootReducer,
)

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }),
})

export const persistor = persistStore(store)

export type RootState = ReturnType<typeof rootReducer>
export type AppDispatch = typeof store.dispatch
