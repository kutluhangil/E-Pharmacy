const CURRENCY = '৳'

/** Prices in the design are shown with the taka sign and no decimals. */
export function formatPrice(value: number): string {
  return `${CURRENCY}${value.toLocaleString('en-US', { maximumFractionDigits: 0 })}`
}

export function formatAmount(value: number): string {
  return value.toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })
}

export function formatSignedAmount(value: number): string {
  const sign = value < 0 ? '-' : '+'
  return `${sign}${formatAmount(Math.abs(value))}`
}

export function formatDate(timestamp: number): string {
  return new Date(timestamp).toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  })
}

export function formatRelativeDate(timestamp: number): string {
  const days = Math.round((Date.now() - timestamp) / 86_400_000)

  if (days <= 0) {
    return 'today'
  }

  if (days === 1) {
    return 'yesterday'
  }

  if (days < 30) {
    return `${days} days ago`
  }

  return formatDate(timestamp)
}
