import { getCountFromServer, getDocs, limit, orderBy, query, where } from 'firebase/firestore'
import { COLLECTIONS, collectionRef, withId } from './collections'
import type { Paginated, Review } from '@/types/models'

export const REVIEWS_PAGE_SIZE = 3

/** Site-wide testimonials rendered in the home page "Reviews" section. */
export async function fetchTestimonials(count: number): Promise<Review[]> {
  const snapshot = await getDocs(
    query(
      collectionRef(COLLECTIONS.reviews),
      where('productId', '==', null),
      orderBy('createdAt', 'desc'),
      limit(count),
    ),
  )

  return snapshot.docs.map((document) => withId<Review>(document))
}

export async function fetchProductReviews(
  productId: string,
  page = 1,
  pageSize = REVIEWS_PAGE_SIZE,
): Promise<Paginated<Review>> {
  const constraints = [where('productId', '==', productId), orderBy('createdAt', 'desc')]

  const countSnapshot = await getCountFromServer(
    query(collectionRef(COLLECTIONS.reviews), ...constraints),
  )
  const total = countSnapshot.data().count

  const snapshot = await getDocs(
    query(collectionRef(COLLECTIONS.reviews), ...constraints, limit(page * pageSize)),
  )
  const items = snapshot.docs
    .slice((page - 1) * pageSize)
    .map((document) => withId<Review>(document))

  return {
    items,
    total,
    page,
    pageSize,
    totalPages: Math.max(1, Math.ceil(total / pageSize)),
  }
}
