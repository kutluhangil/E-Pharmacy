import {
  getCountFromServer,
  getDocs,
  limit,
  orderBy,
  query,
  where,
  type QueryConstraint,
} from 'firebase/firestore'
import { COLLECTIONS, collectionRef, prefixRange, withId } from './collections'
import type { Customer, Paginated } from '@/types/models'

export const CUSTOMERS_PAGE_SIZE = 5

export interface CustomerQuery {
  search?: string
  page?: number
  pageSize?: number
}

function buildConstraints(search?: string): QueryConstraint[] {
  const term = search?.trim()

  if (term) {
    const [start, end] = prefixRange(term)
    return [where('nameLower', '>=', start), where('nameLower', '<=', end), orderBy('nameLower')]
  }

  return [orderBy('registerDate', 'desc')]
}

export async function fetchCustomers(params: CustomerQuery = {}): Promise<Paginated<Customer>> {
  const page = Math.max(1, params.page ?? 1)
  const pageSize = params.pageSize ?? CUSTOMERS_PAGE_SIZE
  const constraints = buildConstraints(params.search)

  const countSnapshot = await getCountFromServer(
    query(collectionRef(COLLECTIONS.customers), ...constraints),
  )
  const total = countSnapshot.data().count

  const snapshot = await getDocs(
    query(collectionRef(COLLECTIONS.customers), ...constraints, limit(page * pageSize)),
  )
  const items = snapshot.docs
    .slice((page - 1) * pageSize)
    .map((document) => withId<Customer>(document))

  return {
    items,
    total,
    page,
    pageSize,
    totalPages: Math.max(1, Math.ceil(total / pageSize)),
  }
}

export async function fetchRecentCustomers(count: number): Promise<Customer[]> {
  const snapshot = await getDocs(
    query(collectionRef(COLLECTIONS.customers), orderBy('registerDate', 'desc'), limit(count)),
  )

  return snapshot.docs.map((document) => withId<Customer>(document))
}

export async function countCustomers(): Promise<number> {
  const snapshot = await getCountFromServer(collectionRef(COLLECTIONS.customers))
  return snapshot.data().count
}
