/** Format kobo to Naira string: 2500000 → ₦25,000 */
export function formatNaira(kobo: number): string {
  return '₦' + (kobo / 100).toLocaleString('en-NG', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  })
}

/** Convert Naira input to kobo for storage */
export function nairaToKobo(naira: number): number {
  return Math.round(naira * 100)
}

/** Generate a short order reference */
export function generateOrderRef(): string {
  return 'NG-' + Math.random().toString(36).substring(2, 8).toUpperCase()
}

/** Truncate text with ellipsis */
export function truncate(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text
  return text.slice(0, maxLength) + '…'
}

/** Get status badge colour classes */
export function statusColor(status: string): string {
  const map: Record<string, string> = {
    pending:    'bg-yellow-100 text-yellow-800',
    processing: 'bg-blue-100 text-blue-800',
    shipped:    'bg-purple-100 text-purple-800',
    delivered:  'bg-green-100 text-green-800',
    cancelled:  'bg-red-100 text-red-800',
  }
  return map[status] ?? 'bg-gray-100 text-gray-800'
}
