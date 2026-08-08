import { useState } from 'react'
import { useParams } from 'react-router-dom'
import { Container } from '@/shared/ui/Container'
import { Button } from '@/shared/ui/Button'
import { Rating } from '@/shared/ui/Rating'
import { ErrorBox, Loader } from '@/shared/ui/Feedback'
import { useAddToCart } from '@/features/cart/useAddToCart'
import { fetchProductById } from '@/services/firebase/products'
import { useAsync } from '@/shared/lib/useAsync'
import { formatPrice } from '@/shared/lib/format'
import { ProductTabs } from './ProductTabs'
import styles from './ProductPage.module.css'

export default function ProductPage() {
  const { productId } = useParams<{ productId: string }>()
  const [quantity, setQuantity] = useState(1)
  const { add, prompt } = useAddToCart()

  if (!productId) {
    throw new Error('ProductPage was rendered without a productId route parameter.')
  }

  const { data: product, loading, error } = useAsync(() => fetchProductById(productId), [productId])

  if (loading) {
    return <Loader label="Loading product…" />
  }

  if (error) {
    return (
      <Container>
        <ErrorBox message={error} />
      </Container>
    )
  }

  if (!product) {
    return null
  }

  return (
    <Container as="section">
      <div className={styles.overview}>
        <div className={styles.mediaColumn}>
          <div className={styles.media}>
            <img
              className={styles.image}
              src={product.photo}
              alt={product.name}
              width={360}
              height={360}
              decoding="async"
            />
          </div>

          <div className={styles.summary}>
            <div className={styles.heading}>
              <h1 className={styles.name}>{product.name}</h1>
              <p className={styles.price}>{formatPrice(product.price)}</p>
            </div>
            <p className={styles.brand}>Brand: {product.brand}</p>
            <div className={styles.ratingRow}>
              <Rating value={product.rating} size={16} />
              <span className={styles.ratingValue}>{product.rating.toFixed(1)}</span>
            </div>

            <div className={styles.buyRow}>
              <div className={styles.quantity}>
                <button
                  type="button"
                  className={styles.step}
                  onClick={() => setQuantity((value) => Math.max(1, value - 1))}
                  aria-label="Decrease quantity"
                >
                  −
                </button>
                <input
                  className={styles.quantityValue}
                  type="number"
                  min={1}
                  value={quantity}
                  onChange={(event) => setQuantity(Math.max(1, Number(event.target.value) || 1))}
                  aria-label="Quantity"
                />
                <button
                  type="button"
                  className={styles.step}
                  onClick={() => setQuantity((value) => value + 1)}
                  aria-label="Increase quantity"
                >
                  +
                </button>
              </div>

              <Button onClick={() => add(product, quantity)}>Add to cart</Button>
            </div>
          </div>
        </div>

        <ProductTabs product={product} />
      </div>

      {prompt}
    </Container>
  )
}
