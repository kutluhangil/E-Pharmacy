import { useState } from 'react'
import { AdminSection } from '@/features/admin/AdminSection'
import { DataTable, type Column } from '@/features/admin/DataTable'
import { Pagination } from '@/shared/ui/Pagination'
import { Truncated } from '@/shared/ui/Truncated'
import { CUSTOMERS_PAGE_SIZE, fetchCustomers } from '@/services/firebase/customers'
import { useAsync } from '@/shared/lib/useAsync'
import { formatDate } from '@/shared/lib/format'
import type { Customer } from '@/types/models'
import styles from './CustomersDataPage.module.css'

const COLUMNS: readonly Column<Customer>[] = [
  {
    key: 'user',
    header: 'User Info',
    render: (customer) => (
      <span className={styles.user}>
        <img
          className={styles.avatar}
          src={customer.photo}
          alt=""
          width={34}
          height={34}
          loading="lazy"
          decoding="async"
        />
        {customer.name}
      </span>
    ),
  },
  {
    key: 'email',
    header: 'Email',
    render: (customer) => <Truncated text={customer.email} length={24} />,
  },
  {
    key: 'address',
    header: 'Address',
    render: (customer) => <Truncated text={customer.address} length={24} />,
  },
  { key: 'phone', header: 'Phone', render: (customer) => customer.phone },
  {
    key: 'registerDate',
    header: 'Register date',
    render: (customer) => formatDate(customer.registerDate),
  },
]

export default function CustomersDataPage() {
  const [search, setSearch] = useState('')
  const [page, setPage] = useState(1)

  const { data, loading, error } = useAsync(
    () => fetchCustomers({ search, page, pageSize: CUSTOMERS_PAGE_SIZE }),
    [search, page],
  )

  return (
    <AdminSection
      title="Customers data"
      filterPlaceholder="User Name"
      filterLabel="Filter customers by name"
      onFilter={(term) => {
        setSearch(term)
        setPage(1)
      }}
    >
      <DataTable
        caption="Customers data"
        columns={COLUMNS}
        rows={data?.items ?? null}
        rowKey={(customer) => customer.id}
        loading={loading}
        error={error}
        emptyMessage="No customers match your filter."
      />

      {data ? (
        <div className={styles.pagination}>
          <Pagination
            page={data.page}
            totalPages={data.totalPages}
            onChange={setPage}
            label="Customer pages"
          />
        </div>
      ) : null}
    </AdminSection>
  )
}
