import { doc, getDoc, getDocs, orderBy, query } from 'firebase/firestore'
import { COLLECTIONS, collectionRef, withId } from './collections'
import { db } from './app'
import type { Store } from '@/types/models'

export async function fetchStores(): Promise<Store[]> {
  const snapshot = await getDocs(query(collectionRef(COLLECTIONS.stores), orderBy('name')))
  return snapshot.docs.map((document) => withId<Store>(document))
}

/** The home page shows six stores picked at random from the collection. */
export async function fetchRandomStores(count: number): Promise<Store[]> {
  const stores = await fetchStores()

  for (let index = stores.length - 1; index > 0; index -= 1) {
    const swap = Math.floor(Math.random() * (index + 1))
    const current = stores[index]!
    stores[index] = stores[swap]!
    stores[swap] = current
  }

  return stores.slice(0, count)
}

export async function fetchStoreById(id: string): Promise<Store> {
  const snapshot = await getDoc(doc(db, COLLECTIONS.stores, id))

  if (!snapshot.exists()) {
    throw new Error(`Store "${id}" does not exist.`)
  }

  return { id: snapshot.id, ...snapshot.data() } as Store
}
