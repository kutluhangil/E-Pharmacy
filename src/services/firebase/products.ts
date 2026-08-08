import {
  addDoc,
  deleteDoc,
  doc,
  getCountFromServer,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
  updateDoc,
  where,
  type QueryConstraint,
} from 'firebase/firestore'
import { COLLECTIONS, collectionRef, prefixRange, withId } from './collections'
import { db } from './app'
import type { Paginated, Product, ProductCategory } from '@/types/models'

export const PRODUCTS_PAGE_SIZE = 12

export interface ProductQuery {
  category?: ProductCategory | ''
  search?: string
  page?: number
  pageSize?: number
  /** Minimum discount percent, used by the home page promo banners. */
  minDiscount?: number
}

function buildConstraints({ category, search, minDiscount }: ProductQuery): QueryConstraint[] {
  const constraints: QueryConstraint[] = []

  if (category) {
    constraints.push(where('category', '==', category))
  }

  if (minDiscount !== undefined) {
    constraints.push(where('discount', '>=', minDiscount))
  }

  const term = search?.trim()

  if (term) {
    const [start, end] = prefixRange(term)
    constraints.push(where('nameLower', '>=', start), where('nameLower', '<=', end))
    // A range filter must be ordered by the same field it filters on.
    constraints.push(orderBy('nameLower'))
  } else if (minDiscount !== undefined) {
    constraints.push(orderBy('discount', 'desc'))
  } else {
    constraints.push(orderBy('createdAt', 'desc'))
  }

  return constraints
}

/**
 * Filtering, ordering and page size are resolved by Firestore. Firestore has no
 * offset operator, so a page is read as `page * pageSize` documents and the last
 * slice is returned; the dataset for this project is small enough for that to be
 * cheaper than caching a cursor per page.
 */
export async function fetchProducts(params: ProductQuery = {}): Promise<Paginated<Product>> {
  const page = Math.max(1, params.page ?? 1)
  const pageSize = params.pageSize ?? PRODUCTS_PAGE_SIZE
  const constraints = buildConstraints(params)

  const countSnapshot = await getCountFromServer(
    query(collectionRef(COLLECTIONS.products), ...constraints),
  )
  const total = countSnapshot.data().count

  const snapshot = await getDocs(
    query(collectionRef(COLLECTIONS.products), ...constraints, limit(page * pageSize)),
  )
  const items = snapshot.docs
    .slice((page - 1) * pageSize)
    .map((document) => withId<Product>(document))

  return {
    items,
    total,
    page,
    pageSize,
    totalPages: Math.max(1, Math.ceil(total / pageSize)),
  }
}

export async function fetchProductById(id: string): Promise<Product> {
  const snapshot = await getDoc(doc(db, COLLECTIONS.products, id))

  if (!snapshot.exists()) {
    throw new Error(`Product "${id}" does not exist.`)
  }

  return { id: snapshot.id, ...snapshot.data() } as Product
}

export type ProductDraft = Omit<Product, 'id' | 'createdAt'>

export async function createProduct(draft: ProductDraft): Promise<Product> {
  const payload = {
    ...draft,
    nameLower: draft.name.toLowerCase(),
    createdAt: Date.now(),
  }
  const reference = await addDoc(collectionRef(COLLECTIONS.products), payload)

  return { id: reference.id, ...payload }
}

export async function updateProduct(id: string, patch: Partial<ProductDraft>): Promise<void> {
  const payload: Record<string, unknown> = { ...patch }

  if (patch.name !== undefined) {
    payload.nameLower = patch.name.toLowerCase()
  }

  await updateDoc(doc(db, COLLECTIONS.products, id), payload)
}

export async function deleteProduct(id: string): Promise<void> {
  await deleteDoc(doc(db, COLLECTIONS.products, id))
}

export async function countProducts(): Promise<number> {
  const snapshot = await getCountFromServer(collectionRef(COLLECTIONS.products))
  return snapshot.data().count
}
