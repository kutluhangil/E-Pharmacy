import { Link } from 'react-router-dom'
import { Button } from '@/shared/ui/Button'
import { formatPrice } from '@/shared/lib/format'
import type { Product } from '@/types/models'
import styles from './ProductCard.module.css'

interface ProductCardProps {
  product: Product
  onAddToCart: (product: Product) => void
}

export function ProductCard({ product, onAddToCart }: ProductCardProps) {
  return (
    <article className={styles.card}>
      <Link to={`/product/${product.id}`} className={styles.media}>
        <img
          className={styles.image}
          src={product.photo}
          alt={product.name}
          width={240}
          height={240}
          loading="lazy"
          decoding="async"
        />
      </Link>

      <div className={styles.body}>
        <div className={styles.heading}>
          <h3 className={styles.name}>{product.name}</h3>
          <p className={styles.price}>{formatPrice(product.price)}</p>
        </div>
        <p className={styles.brand}>{product.brand}</p>

        <div className={styles.actions}>
          <Button size="sm" onClick={() => onAddToCart(product)}>
            Add to cart
          </Button>
          <Link to={`/product/${product.id}`} className={styles.details}>
            Details
          </Link>
        </div>
      </div>
    </article>
  )
}
