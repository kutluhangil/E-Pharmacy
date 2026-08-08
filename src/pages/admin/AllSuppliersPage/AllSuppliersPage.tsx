import { useState } from 'react'
import toast from 'react-hot-toast'
import { AdminSection } from '@/features/admin/AdminSection'
import { DataTable, type Column } from '@/features/admin/DataTable'
import { Badge } from '@/shared/ui/Badge'
import { Icon } from '@/shared/ui/Icon'
import { Pagination } from '@/shared/ui/Pagination'
import { Truncated } from '@/shared/ui/Truncated'
import {
  createSupplier,
  fetchSuppliers,
  SUPPLIERS_PAGE_SIZE,
  updateSupplier,
  type SupplierDraft,
} from '@/services/firebase/suppliers'
import { toAppError } from '@/services/firebase/error'
import { useAsync } from '@/shared/lib/useAsync'
import { formatAmount, formatDate } from '@/shared/lib/format'
import type { Supplier } from '@/types/models'
import { SupplierFormModal } from './SupplierFormModal'
import styles from './AllSuppliersPage.module.css'

type Dialog = { kind: 'closed' } | { kind: 'create' } | { kind: 'edit'; supplier: Supplier }

export default function AllSuppliersPage() {
  const [search, setSearch] = useState('')
  const [page, setPage] = useState(1)
  const [dialog, setDialog] = useState<Dialog>({ kind: 'closed' })
  const [submitting, setSubmitting] = useState(false)

  const { data, loading, error, reload } = useAsync(
    () => fetchSuppliers({ search, page, pageSize: SUPPLIERS_PAGE_SIZE }),
    [search, page],
  )

  const columns: readonly Column<Supplier>[] = [
    { key: 'info', header: 'Suppliers Info', render: (supplier) => supplier.name },
    {
      key: 'address',
      header: 'Address',
      render: (supplier) => <Truncated text={supplier.address} length={22} />,
    },
    {
      key: 'company',
      header: 'Company',
      render: (supplier) => <Truncated text={supplier.company} length={22} />,
    },
    {
      key: 'deliveryDate',
      header: 'Delivery date',
      render: (supplier) => formatDate(supplier.deliveryDate),
    },
    {
      key: 'amount',
      header: 'Ammount',
      render: (supplier) => formatAmount(supplier.amount),
      align: 'right',
    },
    {
      key: 'status',
      header: 'Status',
      render: (supplier) => (
        <Badge tone={supplier.status === 'Active' ? 'open' : 'closed'}>{supplier.status}</Badge>
      ),
    },
    {
      key: 'action',
      header: 'Action',
      render: (supplier) => (
        <button
          type="button"
          className={styles.iconButton}
          onClick={() => setDialog({ kind: 'edit', supplier })}
          aria-label={`Edit ${supplier.name}`}
        >
          <Icon name="edit" size={16} />
        </button>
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

  return (
    <AdminSection
      title="All suppliers"
      filterPlaceholder="User Name"
      filterLabel="Filter suppliers by name"
      onFilter={(term) => {
        setSearch(term)
        setPage(1)
      }}
      addLabel="Add a new supplier"
      onAdd={() => setDialog({ kind: 'create' })}
    >
      <DataTable
        caption="All suppliers"
        columns={columns}
        rows={data?.items ?? null}
        rowKey={(supplier) => supplier.id}
        loading={loading}
        error={error}
        emptyMessage="No suppliers match your filter."
      />

      {data ? (
        <div className={styles.pagination}>
          <Pagination
            page={data.page}
            totalPages={data.totalPages}
            onChange={setPage}
            label="Supplier pages"
          />
        </div>
      ) : null}

      {dialog.kind === 'create' ? (
        <SupplierFormModal
          submitting={submitting}
          onSubmit={(draft: SupplierDraft) =>
            void runMutation(() => createSupplier(draft), 'Supplier added.')
          }
          onClose={() => setDialog({ kind: 'closed' })}
        />
      ) : null}

      {dialog.kind === 'edit' ? (
        <SupplierFormModal
          supplier={dialog.supplier}
          submitting={submitting}
          onSubmit={(draft: SupplierDraft) =>
            void runMutation(() => updateSupplier(dialog.supplier.id, draft), 'Supplier updated.')
          }
          onClose={() => setDialog({ kind: 'closed' })}
        />
      ) : null}
    </AdminSection>
  )
}
