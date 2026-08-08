import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Container } from '@/shared/ui/Container'
import { Button } from '@/shared/ui/Button'
import { TextField } from '@/shared/ui/TextField'
import { SelectField } from '@/shared/ui/SelectField'
import { Pagination } from '@/shared/ui/Pagination'
import { EmptyState, ErrorBox, Loader } from '@/shared/ui/Feedback'
import { ProductCard } from '@/features/products/ProductCard'
import { useAddToCart } from '@/features/cart/useAddToCart'
import { fetchProducts, PRODUCTS_PAGE_SIZE } from '@/services/firebase/products'
import { useAsync } from '@/shared/lib/useAsync'
import { PRODUCT_CATEGORIES, type ProductCategory } from '@/types/models'
import styles from './MedicinePage.module.css'

export default function MedicinePage() {
  const [searchParams, setSearchParams] = useSearchParams()

  const category = (searchParams.get('category') ?? '') as ProductCategory | ''
  const search = searchParams.get('search') ?? ''
  const page = Number(searchParams.get('page') ?? '1')
  const discountParam = searchParams.get('discount')
  const minDiscount = discountParam ? Number(discountParam) : undefined

  const [categoryDraft, setCategoryDraft] = useState(category)
  const [searchDraft, setSearchDraft] = useState(search)

  const { add, prompt } = useAddToCart()

  const { data, loading, error } = useAsync(
    () =>
      fetchProducts({
        category,
        search,
        page,
        pageSize: PRODUCTS_PAGE_SIZE,
        ...(minDiscount === undefined ? {} : { minDiscount }),
      }),
    [category, search, page, minDiscount],
  )

  function applyFilter() {
    const next = new URLSearchParams()

    if (categoryDraft) {
      next.set('category', categoryDraft)
    }

    if (searchDraft.trim()) {
      next.set('search', searchDraft.trim())
    }

    if (discountParam) {
      next.set('discount', discountParam)
    }

    setSearchParams(next)
  }

  function goToPage(nextPage: number) {
    const next = new URLSearchParams(searchParams)
    next.set('page', String(nextPage))
    setSearchParams(next)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <Container as="section" aria-labelledby="medicine-title">
      <h1 id="medicine-title" className={styles.title}>
        Medicine
      </h1>

      {minDiscount === undefined ? null : (
        <p className={styles.promoNote}>
          Showing products with a discount of {minDiscount}% or more.{' '}
          <button
            type="button"
            className={styles.clear}
            onClick={() => {
              const next = new URLSearchParams(searchParams)
              next.delete('discount')
              next.delete('page')
              setSearchParams(next)
            }}
          >
            Show all
          </button>
        </p>
      )}

      <form
        className={styles.filters}
        onSubmit={(event) => {
          event.preventDefault()
          applyFilter()
        }}
      >
        <SelectField
          placeholder="Product category"
          options={PRODUCT_CATEGORIES}
          value={categoryDraft}
          onChange={(event) => setCategoryDraft(event.target.value as ProductCategory | '')}
          aria-label="Product category"
          className={styles.category}
        />
        <TextField
          placeholder="Search medicine"
          value={searchDraft}
          onChange={(event) => setSearchDraft(event.target.value)}
          aria-label="Search medicine"
          className={styles.search}
        />
        <Button type="submit" className={styles.filterButton}>
          Filter
        </Button>
      </form>

      {loading ? <Loader label="Loading medicine…" /> : null}
      {error ? <ErrorBox message={error} /> : null}
      {data && data.items.length === 0 ? (
        <EmptyState message="Nothing was found for your request" />
      ) : null}

      {data && data.items.length > 0 ? (
        <>
          <ul className={styles.list}>
            {data.items.map((product) => (
              <li key={product.id}>
                <ProductCard product={product} onAddToCart={add} />
              </li>
            ))}
          </ul>

          <div className={styles.pagination}>
            <Pagination
              page={data.page}
              totalPages={data.totalPages}
              onChange={goToPage}
              label="Product pages"
            />
          </div>
        </>
      ) : null}

      {prompt}
    </Container>
  )
}
