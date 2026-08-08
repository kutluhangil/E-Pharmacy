import { useState } from 'react'
import { AdminSection } from '@/features/admin/AdminSection'
import { DataTable, type Column } from '@/features/admin/DataTable'
import { Badge, type BadgeTone } from '@/shared/ui/Badge'
import { Pagination } from '@/shared/ui/Pagination'
import { Truncated } from '@/shared/ui/Truncated'
import { fetchOrders, ORDERS_PAGE_SIZE } from '@/services/firebase/orders'
import { useAsync } from '@/shared/lib/useAsync'
import { formatDate, formatPrice } from '@/shared/lib/format'
import type { Order, OrderStatus } from '@/types/models'
import styles from './AllOrdersPage.module.css'

const STATUS_TONE: Record<OrderStatus, BadgeTone> = {
  Confirmed: 'open',
  Shipping: 'warning',
  Pending: 'neutral',
  Cancelled: 'closed',
}

const COLUMNS: readonly Column<Order>[] = [
  {
    key: 'user',
    header: 'User Info',
    render: (order) => (
      <span className={styles.user}>
        <span className={styles.avatar} aria-hidden="true">
          {order.userName.slice(0, 1).toUpperCase()}
        </span>
        <span>
          <span className={styles.userName}>{order.userName}</span>
          <span className={styles.userEmail}>
            <Truncated text={order.userEmail} length={24} />
          </span>
        </span>
      </span>
    ),
  },
  {
    key: 'address',
    header: 'Address',
    render: (order) => <Truncated text={order.address} length={24} />,
  },
  {
    key: 'products',
    header: 'Products',
    render: (order) => (
      <Truncated text={order.products.map((product) => product.name).join(', ')} length={28} />
    ),
  },
  { key: 'date', header: 'Order date', render: (order) => formatDate(order.orderDate) },
  { key: 'price', header: 'Price', render: (order) => formatPrice(order.price), align: 'right' },
  {
    key: 'status',
    header: 'Status',
    render: (order) => <Badge tone={STATUS_TONE[order.status]}>{order.status}</Badge>,
  },
]

export default function AllOrdersPage() {
  const [search, setSearch] = useState('')
  const [page, setPage] = useState(1)

  const { data, loading, error } = useAsync(
    () => fetchOrders({ search, page, pageSize: ORDERS_PAGE_SIZE }),
    [search, page],
  )

  return (
    <AdminSection
      title="All orders"
      filterPlaceholder="User Name"
      filterLabel="Filter orders by user name"
      onFilter={(term) => {
        setSearch(term)
        setPage(1)
      }}
    >
      <DataTable
        caption="All orders"
        columns={COLUMNS}
        rows={data?.items ?? null}
        rowKey={(order) => order.id}
        loading={loading}
        error={error}
        emptyMessage="No orders match your filter."
      />

      {data ? (
        <div className={styles.pagination}>
          <Pagination
            page={data.page}
            totalPages={data.totalPages}
            onChange={setPage}
            label="Order pages"
          />
        </div>
      ) : null}
    </AdminSection>
  )
}
