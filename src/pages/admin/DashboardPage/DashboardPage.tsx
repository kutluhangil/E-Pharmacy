import { Icon, type IconName } from '@/shared/ui/Icon'
import { Badge } from '@/shared/ui/Badge'
import { ErrorBox, Loader } from '@/shared/ui/Feedback'
import { Truncated } from '@/shared/ui/Truncated'
import { countProducts } from '@/services/firebase/products'
import { countSuppliers } from '@/services/firebase/suppliers'
import { countCustomers, fetchRecentCustomers } from '@/services/firebase/customers'
import { fetchTransactions } from '@/services/firebase/transactions'
import { useAsync } from '@/shared/lib/useAsync'
import { formatAmount, formatSignedAmount } from '@/shared/lib/format'
import type { Transaction } from '@/types/models'
import styles from './DashboardPage.module.css'

const RECENT_CUSTOMERS = 5
const TRANSACTION_ROWS = 6

interface StatCard {
  label: string
  value: number
  icon: IconName
}

function transactionTone(type: Transaction['type']) {
  if (type === 'income') {
    return 'open' as const
  }

  return type === 'expense' ? ('closed' as const) : ('neutral' as const)
}

export default function DashboardPage() {
  const stats = useAsync(
    async () =>
      Promise.all([countProducts(), countSuppliers(), countCustomers()]).then(
        ([products, suppliers, customers]): StatCard[] => [
          { label: 'All products', value: products, icon: 'box' },
          { label: 'All suppliers', value: suppliers, icon: 'suppliers' },
          { label: 'All customers', value: customers, icon: 'users' },
        ],
      ),
    [],
  )

  const customers = useAsync(() => fetchRecentCustomers(RECENT_CUSTOMERS), [])
  const transactions = useAsync(() => fetchTransactions(TRANSACTION_ROWS), [])

  return (
    <section aria-labelledby="dashboard-title">
      <h1 id="dashboard-title" className={styles.title}>
        Statistics
      </h1>

      {stats.loading ? <Loader /> : null}
      {stats.error ? <ErrorBox message={stats.error} /> : null}

      {stats.data ? (
        <ul className={styles.stats}>
          {stats.data.map((card, index) => (
            <li
              key={card.label}
              className={[styles.stat, index === 0 ? styles.statAccent : '']
                .filter(Boolean)
                .join(' ')}
            >
              <p className={styles.statLabel}>
                <Icon name={card.icon} size={18} />
                {card.label}
              </p>
              <p className={styles.statValue}>{card.value.toLocaleString('en-US')}</p>
            </li>
          ))}
        </ul>
      ) : null}

      <div className={styles.panels}>
        <section className={styles.panel} aria-labelledby="recent-customers-title">
          <h2 id="recent-customers-title" className={styles.panelTitle}>
            Recent Customers
          </h2>

          {customers.loading ? <Loader /> : null}
          {customers.error ? <ErrorBox message={customers.error} /> : null}

          {customers.data ? (
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th scope="col">Name</th>
                    <th scope="col">Email</th>
                    <th scope="col">Spent</th>
                  </tr>
                </thead>
                <tbody>
                  {customers.data.map((customer) => (
                    <tr key={customer.id}>
                      <td>{customer.name}</td>
                      <td>
                        <Truncated text={customer.email} length={22} />
                      </td>
                      <td>{formatAmount(customer.spent)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : null}
        </section>

        <section className={styles.panel} aria-labelledby="income-expenses-title">
          <h2 id="income-expenses-title" className={styles.panelTitle}>
            Income/Expenses
          </h2>

          {transactions.loading ? <Loader /> : null}
          {transactions.error ? <ErrorBox message={transactions.error} /> : null}

          {transactions.data ? (
            <ul className={styles.transactions}>
              {transactions.data.map((transaction) => (
                <li key={transaction.id} className={styles.transaction}>
                  <Badge tone={transactionTone(transaction.type)}>
                    {transaction.type === 'error' ? 'Error' : transaction.type}
                  </Badge>

                  <div className={styles.transactionBody}>
                    <p className={styles.transactionTitle}>
                      <Truncated text={transaction.title} length={38} />
                    </p>
                    {transaction.email ? (
                      <p className={styles.transactionEmail}>{transaction.email}</p>
                    ) : null}
                  </div>

                  <p
                    className={[
                      styles.amount,
                      transaction.type === 'expense' ? styles.amountNegative : '',
                      transaction.type === 'error' ? styles.amountVoid : '',
                    ]
                      .filter(Boolean)
                      .join(' ')}
                  >
                    {formatSignedAmount(transaction.amount)}
                  </p>
                </li>
              ))}
            </ul>
          ) : null}
        </section>
      </div>
    </section>
  )
}
