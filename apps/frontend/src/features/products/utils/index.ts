const priceFormatter = new Intl.NumberFormat('ru-RU', {
  style: 'currency',
  currency: 'RUB',
  minimumFractionDigits: 0,
})

const dateFormatter = new Intl.DateTimeFormat('ru-RU', {
  dateStyle: 'short',
  timeStyle: 'short',
})

export const formatPrice = (priceKopecks: number) =>
  priceFormatter.format(priceKopecks / 100)

export const formatCheckedAt = (checkedAt: string | null) => {
  const timestamp = Date.parse(checkedAt ?? '')
  return Number.isNaN(timestamp) ? '-' : dateFormatter.format(timestamp)
}
