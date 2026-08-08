import { useCallback, useState } from 'react'
import toast from 'react-hot-toast'
import { Modal } from '@/shared/ui/Modal'
import { LinkButton } from '@/shared/ui/Button'
import { addToCart } from '@/store/cartSlice'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import { selectIsLoggedIn } from '@/store/selectors'
import type { Product } from '@/types/models'
import styles from './useAddToCart.module.css'

/**
 * Adding to the cart requires a session; an anonymous visitor is offered
 * registration or login in a modal instead.
 */
export function useAddToCart() {
  const dispatch = useAppDispatch()
  const isLoggedIn = useAppSelector(selectIsLoggedIn)
  const [promptOpen, setPromptOpen] = useState(false)

  const add = useCallback(
    (product: Product, quantity = 1) => {
      if (!isLoggedIn) {
        setPromptOpen(true)
        return
      }

      dispatch(addToCart({ product, quantity }))
      toast.success(`${product.name} added to your cart.`)
    },
    [dispatch, isLoggedIn],
  )

  const prompt = promptOpen ? (
    <Modal
      title="You need an account"
      subtitle="Register or log in to add medicine to your cart and place an order."
      onClose={() => setPromptOpen(false)}
    >
      <div className={styles.actions}>
        <LinkButton to="/register" size="lg" block>
          Register
        </LinkButton>
        <LinkButton to="/login" variant="soft" size="lg" block>
          Log in
        </LinkButton>
      </div>
    </Modal>
  ) : null

  return { add, prompt }
}
