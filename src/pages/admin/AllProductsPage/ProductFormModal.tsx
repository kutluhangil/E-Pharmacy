import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import * as yup from 'yup'
import { Modal } from '@/shared/ui/Modal'
import { Button } from '@/shared/ui/Button'
import { TextField } from '@/shared/ui/TextField'
import { SelectField } from '@/shared/ui/SelectField'
import { PRODUCT_CATEGORIES, type Product, type ProductCategory } from '@/types/models'
import type { ProductDraft } from '@/services/firebase/products'
import styles from './ProductFormModal.module.css'

const productSchema = yup.object({
  name: yup.string().trim().required('Product info is required.'),
  category: yup
    .string()
    .oneOf(PRODUCT_CATEGORIES, 'Choose one of the available categories.')
    .required('Category is required.'),
  stock: yup
    .number()
    .typeError('Stock must be a number.')
    .integer('Stock must be a whole number.')
    .min(0, 'Stock cannot be negative.')
    .required('Stock is required.'),
  suppliers: yup.string().trim().required('Suppliers is required.'),
  price: yup
    .number()
    .typeError('Price must be a number.')
    .min(0, 'Price cannot be negative.')
    .required('Price is required.'),
})

type ProductFormValues = yup.InferType<typeof productSchema>

interface ProductFormModalProps {
  product?: Product
  submitting: boolean
  onSubmit: (draft: ProductDraft) => void
  onClose: () => void
}

const PLACEHOLDER_PHOTO = '/product-placeholder.svg'

export function ProductFormModal({
  product,
  submitting,
  onSubmit,
  onClose,
}: ProductFormModalProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ProductFormValues>({
    resolver: yupResolver(productSchema),
    defaultValues: {
      name: product?.name ?? '',
      category: product?.category ?? 'Medicine',
      stock: product?.stock ?? 0,
      suppliers: product?.suppliers ?? '',
      price: product?.price ?? 0,
    },
  })

  return (
    <Modal
      title={product ? 'Edit product' : 'Add a new product'}
      subtitle={
        product
          ? 'Update the product data and save your changes.'
          : 'Fill in the product data to add it to your store.'
      }
      wide
      onClose={onClose}
    >
      <form
        className={styles.form}
        noValidate
        onSubmit={handleSubmit((values) =>
          onSubmit({
            name: values.name,
            category: values.category as ProductCategory,
            stock: values.stock,
            suppliers: values.suppliers,
            price: values.price,
            brand: product?.brand ?? values.suppliers,
            photo: product?.photo ?? PLACEHOLDER_PHOTO,
            description: product?.description ?? '',
            rating: product?.rating ?? 0,
            discount: product?.discount ?? 0,
          }),
        )}
      >
        <div className={styles.grid}>
          <TextField
            label="Product Info"
            placeholder="Product name"
            error={errors.name?.message}
            {...register('name')}
          />
          <SelectField
            label="Category"
            options={PRODUCT_CATEGORIES}
            error={errors.category?.message}
            {...register('category')}
          />
          <TextField
            label="Stock"
            type="number"
            min={0}
            error={errors.stock?.message}
            {...register('stock')}
          />
          <TextField
            label="Suppliers"
            placeholder="Supplier name"
            error={errors.suppliers?.message}
            {...register('suppliers')}
          />
          <TextField
            label="Price"
            type="number"
            min={0}
            step="0.01"
            error={errors.price?.message}
            {...register('price')}
          />
        </div>

        <div className={styles.actions}>
          <Button type="submit" disabled={submitting}>
            {product ? 'Save' : 'Add'}
          </Button>
          <Button type="button" variant="ghost" onClick={onClose}>
            Cancel
          </Button>
        </div>
      </form>
    </Modal>
  )
}
