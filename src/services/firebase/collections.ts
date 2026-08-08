import {
  collection,
  type CollectionReference,
  type DocumentData,
  type QueryDocumentSnapshot,
} from 'firebase/firestore'
import { db } from './app'

export const COLLECTIONS = {
  users: 'users',
  stores: 'stores',
  products: 'products',
  reviews: 'reviews',
  customers: 'customers',
  suppliers: 'suppliers',
  orders: 'orders',
  transactions: 'transactions',
  carts: 'carts',
} as const

export type CollectionName = (typeof COLLECTIONS)[keyof typeof COLLECTIONS]

export function collectionRef(name: CollectionName): CollectionReference<DocumentData> {
  return collection(db, name)
}

/** Merges the Firestore document id into the document data. */
export function withId<T>(snapshot: QueryDocumentSnapshot<DocumentData>): T {
  return { id: snapshot.id, ...snapshot.data() } as T
}

/**
 * Firestore has no case-insensitive "contains" operator, so searchable
 * documents carry a lowercased copy of their name and are queried by prefix.
 */
export function prefixRange(term: string): [string, string] {
  const start = term.trim().toLowerCase()
  return [start, `${start}`]
}
