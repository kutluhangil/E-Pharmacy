import {
  addDoc,
  doc,
  getCountFromServer,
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
import type { Paginated, Supplier } from '@/types/models'

export const SUPPLIERS_PAGE_SIZE = 5

export interface SupplierQuery {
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

  return [orderBy('deliveryDate', 'desc')]
}

export async function fetchSuppliers(params: SupplierQuery = {}): Promise<Paginated<Supplier>> {
  const page = Math.max(1, params.page ?? 1)
  const pageSize = params.pageSize ?? SUPPLIERS_PAGE_SIZE
  const constraints = buildConstraints(params.search)

  const countSnapshot = await getCountFromServer(
    query(collectionRef(COLLECTIONS.suppliers), ...constraints),
  )
  const total = countSnapshot.data().count

  const snapshot = await getDocs(
    query(collectionRef(COLLECTIONS.suppliers), ...constraints, limit(page * pageSize)),
  )
  const items = snapshot.docs
    .slice((page - 1) * pageSize)
    .map((document) => withId<Supplier>(document))

  return {
    items,
    total,
    page,
    pageSize,
    totalPages: Math.max(1, Math.ceil(total / pageSize)),
  }
}

export type SupplierDraft = Omit<Supplier, 'id'>

export async function createSupplier(draft: SupplierDraft): Promise<Supplier> {
  const payload = { ...draft, nameLower: draft.name.toLowerCase() }
  const reference = await addDoc(collectionRef(COLLECTIONS.suppliers), payload)

  return { id: reference.id, ...draft }
}

export async function updateSupplier(id: string, patch: Partial<SupplierDraft>): Promise<void> {
  const payload: Record<string, unknown> = { ...patch }

  if (patch.name !== undefined) {
    payload.nameLower = patch.name.toLowerCase()
  }

  await updateDoc(doc(db, COLLECTIONS.suppliers, id), payload)
}

export async function countSuppliers(): Promise<number> {
  const snapshot = await getCountFromServer(collectionRef(COLLECTIONS.suppliers))
  return snapshot.data().count
}
