import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import { useNavigate } from 'react-router-dom'
import { useState } from 'react'
import toast from 'react-hot-toast'
import * as yup from 'yup'
import { Container } from '@/shared/ui/Container'
import { Button, LinkButton } from '@/shared/ui/Button'
import { TextField } from '@/shared/ui/TextField'
import { EmptyState } from '@/shared/ui/Feedback'
import { createOrder } from '@/services/firebase/orders'
import { toAppError } from '@/services/firebase/error'
import { clearCart, removeFromCart, setQuantity } from '@/store/cartSlice'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import { selectCartItems, selectCartTotal, selectUser } from '@/store/selectors'
import { formatPrice } from '@/shared/lib/format'
import styles from './CartPage.module.css'

const shippingSchema = yup.object({
  name: yup.string().trim().required('Name is required.'),
  email: yup
    .string()
    .trim()
    .required('Email address is required.')
    .email('Enter a valid email address.'),
  phone: yup.string().trim().required('Phone number is required.'),
  address: yup.string().trim().required('Address is required.'),
  payment: yup
    .string()
    .oneOf(['Cash On Delivery', 'Bank'], 'Choose a payment method.')
    .required('Choose a payment method.'),
})

type ShippingValues = yup.InferType<typeof shippingSchema>

export default function CartPage() {
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const items = useAppSelector(selectCartItems)
  const total = useAppSelector(selectCartTotal)
  const user = useAppSelector(selectUser)
  const [submitting, setSubmitting] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ShippingValues>({
    resolver: yupResolver(shippingSchema),
    defaultValues: {
      name: user?.name ?? '',
      email: user?.email ?? '',
      phone: user?.phone ?? '',
      address: user?.address ?? '',
      payment: 'Cash On Delivery',
    },
  })

  async function onSubmit(values: ShippingValues) {
    if (!user) {
      throw new Error('CartPage is a private route but no user is present in the store.')
    }

    if (items.length === 0) {
      toast.error('Your cart is empty.')
      return
    }

    setSubmitting(true)

    try {
      await createOrder({
        userId: user.uid,
        userName: values.name,
        userEmail: values.email,
        userPhoto: '',
        address: values.address,
        products: items.map((item) => ({
          productId: item.productId,
          name: item.name,
          photo: item.photo,
          price: item.price,
          quantity: item.quantity,
        })),
        orderDate: Date.now(),
        price: total,
        status: 'Pending',
      })

      dispatch(clearCart())
      toast.success('Your order has been placed.')
      navigate('/medicine')
    } catch (error) {
      toast.error(toAppError(error).message)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <Container as="section" aria-labelledby="cart-title">
      <h1 id="cart-title" className={styles.title}>
        Cart
      </h1>

      {items.length === 0 ? (
        <div className={styles.emptyBlock}>
          <EmptyState message="Your cart is empty." />
          <LinkButton to="/medicine" size="lg">
            Browse medicine
          </LinkButton>
        </div>
      ) : (
        <form className={styles.layout} onSubmit={handleSubmit(onSubmit)} noValidate>
          <div className={styles.column}>
            <section className={styles.card} aria-labelledby="shipping-title">
              <h2 id="shipping-title" className={styles.cardTitle}>
                Shipping info
              </h2>
              <p className={styles.hint}>
                Enter your shipping info where you&apos;ll get the product. You can also send any
                other location where you need the products.
              </p>

              <div className={styles.fields}>
                <TextField label="Name" error={errors.name?.message} {...register('name')} />
                <TextField
                  label="Email address"
                  type="email"
                  error={errors.email?.message}
                  {...register('email')}
                />
                <TextField
                  label="Phone"
                  type="tel"
                  error={errors.phone?.message}
                  {...register('phone')}
                />
                <TextField
                  label="Address"
                  error={errors.address?.message}
                  {...register('address')}
                />
              </div>
            </section>

            <section className={styles.card} aria-labelledby="payment-title">
              <h2 id="payment-title" className={styles.cardTitle}>
                Payment method
              </h2>

              <fieldset className={styles.payment}>
                <legend className="visually-hidden">Payment method</legend>
                <label className={styles.radio}>
                  <input type="radio" value="Cash On Delivery" {...register('payment')} />
                  Cash On Delivery
                </label>
                <label className={styles.radio}>
                  <input type="radio" value="Bank" {...register('payment')} />
                  Bank
                </label>
              </fieldset>
              {errors.payment ? (
                <p className={styles.error} role="alert">
                  {errors.payment.message}
                </p>
              ) : null}
            </section>
          </div>

          <div className={styles.column}>
            <section className={styles.card} aria-labelledby="items-title">
              <h2 id="items-title" className={styles.cardTitle}>
                Selected products
              </h2>

              <ul className={styles.items}>
                {items.map((item) => (
                  <li key={item.productId} className={styles.item}>
                    <img
                      className={styles.thumb}
                      src={item.photo}
                      alt={item.name}
                      width={64}
                      height={64}
                      loading="lazy"
                      decoding="async"
                    />

                    <div className={styles.itemBody}>
                      <p className={styles.itemName}>{item.name}</p>
                      <p className={styles.itemPrice}>{formatPrice(item.price)} per unit</p>
                    </div>

                    <div className={styles.itemControls}>
                      <label className={styles.qtyLabel}>
                        <span className="visually-hidden">Quantity of {item.name}</span>
                        <input
                          className={styles.qty}
                          type="number"
                          min={1}
                          value={item.quantity}
                          onChange={(event) =>
                            dispatch(
                              setQuantity({
                                productId: item.productId,
                                quantity: Number(event.target.value) || 1,
                              }),
                            )
                          }
                        />
                      </label>
                      <p className={styles.itemTotal}>{formatPrice(item.price * item.quantity)}</p>
                      <Button
                        variant="danger"
                        size="sm"
                        onClick={() => dispatch(removeFromCart(item.productId))}
                      >
                        Remove
                      </Button>
                    </div>
                  </li>
                ))}
              </ul>
            </section>

            <section className={styles.card} aria-labelledby="summary-title">
              <h2 id="summary-title" className={styles.cardTitle}>
                Order details
              </h2>
              <p className={styles.hint}>
                Shipping and additional costs are calculated based on the values you have entered.
              </p>

              <p className={styles.total}>
                <span>Total</span>
                <span>{formatPrice(total)}</span>
              </p>

              <Button type="submit" size="lg" block disabled={submitting}>
                {submitting ? 'Placing order…' : 'Place order'}
              </Button>
            </section>
          </div>
        </form>
      )}
    </Container>
  )
}
