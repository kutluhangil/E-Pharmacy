import { getDocs, limit, orderBy, query } from 'firebase/firestore'
import { COLLECTIONS, collectionRef, withId } from './collections'
import type { Transaction } from '@/types/models'

/** Rows of the dashboard "Income/Expenses" panel, newest first. */
export async function fetchTransactions(count: number): Promise<Transaction[]> {
  const snapshot = await getDocs(
    query(collectionRef(COLLECTIONS.transactions), orderBy('date', 'desc'), limit(count)),
  )

  return snapshot.docs.map((document) => withId<Transaction>(document))
}
