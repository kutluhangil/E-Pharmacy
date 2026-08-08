import { useState } from 'react'
import toast from 'react-hot-toast'
import { AdminSection } from '@/features/admin/AdminSection'
import { DataTable, type Column } from '@/features/admin/DataTable'
import { Button } from '@/shared/ui/Button'
import { Icon } from '@/shared/ui/Icon'
import { Modal } from '@/shared/ui/Modal'
import { Pagination } from '@/shared/ui/Pagination'
import { Truncated } from '@/shared/ui/Truncated'
import {
  createProduct,
  deleteProduct,
  fetchProducts,
  updateProduct,
  type ProductDraft,
} from '@/services/firebase/products'
import { toAppError } from '@/services/firebase/error'
import { useAsync } from '@/shared/lib/useAsync'
import { formatPrice } from '@/shared/lib/format'
import type { Product } from '@/types/models'
import { ProductFormModal } from './ProductFormModal'
import styles from './AllProductsPage.module.css'

const PAGE_SIZE = 5

type Dialog =
  | { kind: 'closed' }
  | { kind: 'create' }
  | { kind: 'edit'; product: Product }
  | { kind: 'delete'; product: Product }

export default function AllProductsPage() {
  const [search, setSearch] = useState('')
  const [page, setPage] = useState(1)
  const [dialog, setDialog] = useState<Dialog>({ kind: 'closed' })
  const [submitting, setSubmitting] = useState(false)

  const { data, loading, error, reload } = useAsync(
    () => fetchProducts({ search, page, pageSize: PAGE_SIZE }),
    [search, page],
  )

  const columns: readonly Column<Product>[] = [
    {
      key: 'info',
      header: 'Product Info',
      render: (product) => (
        <span className={styles.product}>
          <img
            className={styles.thumb}
            src={product.photo}
            alt=""
            width={36}
            height={36}
            loading="lazy"
            decoding="async"
          />
          <Truncated text={product.name} length={22} />
        </span>
      ),
    },
    { key: 'category', header: 'Category', render: (product) => product.category },
    { key: 'stock', header: 'Stock', render: (product) => product.stock, align: 'right' },
    {
      key: 'suppliers',
      header: 'Suppliers',
      render: (product) => <Truncated text={product.suppliers} length={18} />,
    },
    {
      key: 'price',
      header: 'Price',
      render: (product) => formatPrice(product.price),
      align: 'right',
    },
    {
      key: 'action',
      header: 'Action',
      render: (product) => (
        <span className={styles.rowActions}>
          <button
            type="button"
            className={styles.iconButton}
            onClick={() => setDialog({ kind: 'edit', product })}
            aria-label={`Edit ${product.name}`}
          >
            <Icon name="edit" size={16} />
          </button>
          <button
            type="button"
            className={[styles.iconButton, styles.iconDanger].join(' ')}
            onClick={() => setDialog({ kind: 'delete', product })}
            aria-label={`Delete ${product.name}`}
          >
            <Icon name="trash" size={16} />
          </button>
        </span>
      ),
      align: 'center',
    },
  ]

  async function runMutation(action: () => Promise<unknown>, successMessage: string) {
    setSubmitting(true)

    try {
      await action()
      setDialog({ kind: 'closed' })
      toast.success(successMessage)
      reload()
    } catch (mutationError) {
      toast.error(toAppError(mutationError).message)
    } finally {
      setSubmitting(false)
    }
  }

  function onCreate(draft: ProductDraft) {
    void runMutation(() => createProduct(draft), 'Product added.')
  }

  function onUpdate(product: Product, draft: ProductDraft) {
    void runMutation(() => updateProduct(product.id, draft), 'Product updated.')
  }

  function onDelete(product: Product) {
    void runMutation(() => deleteProduct(product.id), 'Product deleted.')
  }

  return (
    <AdminSection
      title="All products"
      filterPlaceholder="Product Name"
      filterLabel="Filter products by name"
      onFilter={(term) => {
        setSearch(term)
        setPage(1)
      }}
      addLabel="Add a new product"
      onAdd={() => setDialog({ kind: 'create' })}
    >
      <DataTable
        caption="All products"
        columns={columns}
        rows={data?.items ?? null}
        rowKey={(product) => product.id}
        loading={loading}
        error={error}
        emptyMessage="No products match your filter."
      />

      {data ? (
        <div className={styles.pagination}>
          <Pagination
            page={data.page}
            totalPages={data.totalPages}
            onChange={setPage}
            label="Product pages"
          />
        </div>
      ) : null}

      {dialog.kind === 'create' ? (
        <ProductFormModal
          submitting={submitting}
          onSubmit={onCreate}
          onClose={() => setDialog({ kind: 'closed' })}
        />
      ) : null}

      {dialog.kind === 'edit' ? (
        <ProductFormModal
          product={dialog.product}
          submitting={submitting}
          onSubmit={(draft) => onUpdate(dialog.product, draft)}
          onClose={() => setDialog({ kind: 'closed' })}
        />
      ) : null}

      {dialog.kind === 'delete' ? (
        <Modal
          title="Delete product"
          subtitle={`"${dialog.product.name}" will be removed from your store. This cannot be undone.`}
          onClose={() => setDialog({ kind: 'closed' })}
        >
          <div className={styles.dialogActions}>
            <Button variant="danger" disabled={submitting} onClick={() => onDelete(dialog.product)}>
              Delete
            </Button>
            <Button variant="ghost" onClick={() => setDialog({ kind: 'closed' })}>
              Cancel
            </Button>
          </div>
        </Modal>
      ) : null}
    </AdminSection>
  )
}
