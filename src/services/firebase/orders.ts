import {
  addDoc,
  getCountFromServer,
  getDocs,
  limit,
  orderBy,
  query,
  where,
  type QueryConstraint,
} from 'firebase/firestore'
import { COLLECTIONS, collectionRef, prefixRange, withId } from './collections'
import type { Order, Paginated } from '@/types/models'

export const ORDERS_PAGE_SIZE = 5

export interface OrderQuery {
  search?: string
  page?: number
  pageSize?: number
}

function buildConstraints(search?: string): QueryConstraint[] {
  const term = search?.trim()

  if (term) {
    const [start, end] = prefixRange(term)
    return [
      where('userNameLower', '>=', start),
      where('userNameLower', '<=', end),
      orderBy('userNameLower'),
    ]
  }

  return [orderBy('orderDate', 'desc')]
}

export async function fetchOrders(params: OrderQuery = {}): Promise<Paginated<Order>> {
  const page = Math.max(1, params.page ?? 1)
  const pageSize = params.pageSize ?? ORDERS_PAGE_SIZE
  const constraints = buildConstraints(params.search)

  const countSnapshot = await getCountFromServer(
    query(collectionRef(COLLECTIONS.orders), ...constraints),
  )
  const total = countSnapshot.data().count

  const snapshot = await getDocs(
    query(collectionRef(COLLECTIONS.orders), ...constraints, limit(page * pageSize)),
  )
  const items = snapshot.docs
    .slice((page - 1) * pageSize)
    .map((document) => withId<Order>(document))

  return {
    items,
    total,
    page,
    pageSize,
    totalPages: Math.max(1, Math.ceil(total / pageSize)),
  }
}

export type OrderDraft = Omit<Order, 'id'>

export async function createOrder(draft: OrderDraft): Promise<Order> {
  const payload = { ...draft, userNameLower: draft.userName.toLowerCase() }
  const reference = await addDoc(collectionRef(COLLECTIONS.orders), payload)

  return { id: reference.id, ...draft }
}
