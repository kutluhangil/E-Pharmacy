/**
 * redux-persist ships a CommonJS web storage module whose default export does
 * not survive Vite's ESM interop, so the adapter is implemented directly.
 */
export const localStorageAdapter = {
  getItem(key: string): Promise<string | null> {
    return Promise.resolve(window.localStorage.getItem(key))
  },
  setItem(key: string, value: string): Promise<void> {
    window.localStorage.setItem(key, value)
    return Promise.resolve()
  },
  removeItem(key: string): Promise<void> {
    window.localStorage.removeItem(key)
    return Promise.resolve()
  },
}
